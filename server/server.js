require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Groq = require('groq-sdk');

const User = require('./models/User');
const Meeting = require('./models/Meeting');
const protect = require('./middleware/auth');

const app = express();
const server = http.createServer(app);

const allowedOrigins = [
  'http://localhost:5173',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: '25mb' }));

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST']
  }
});

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Ensure temp uploads folder exists for Whisper audio chunks
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `chunk-${Date.now()}.webm`)
});
const upload = multer({ storage });

const URGENT_KEYWORDS = [
  'deadline', 'urgent', 'critical', 'action item', 'blocker',
  'architecture', 'important', 'deliverable', 'milestone', 'roadmap'
];

function detectUrgentKeyword(text) {
  const lower = text.toLowerCase();
  return URGENT_KEYWORDS.find((kw) => lower.includes(kw)) || null;
}

function generateToken(user) {
  return jwt.sign(
    { id: user._id, name: user.name, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Socket.IO Real-Time Engine
io.on('connection', (socket) => {
  socket.on('join-meeting', (meetingId) => {
    socket.join(meetingId);
  });

  socket.on('live-transcript-chunk', ({ meetingId, text, timestamp }) => {
    const matchedKeyword = detectUrgentKeyword(text);
    io.to(meetingId).emit('transcript-updated', { text, timestamp });

    if (matchedKeyword) {
      io.to(meetingId).emit('urgency-detected', {
        keyword: matchedKeyword,
        snippet: text,
        timestamp
      });
    }
  });
});

// Health Check
app.get('/', (req, res) => {
  res.json({ status: 'Meet Gist API & Socket.IO Server Running' });
});

// ========================
// AUTH ROUTES
// ========================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    res.status(201).json({
      token: generateToken(user),
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({
      token: generateToken(user),
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/auth/me', protect, (req, res) => {
  res.json({ user: req.user });
});

// ========================
// AI & MEETING ROUTES (PROTECTED)
// ========================
app.post('/api/transcribe', protect, upload.single('audio'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No audio file uploaded' });

  const filePath = req.file.path;
  try {
    const transcription = await groq.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
     model: 'whisper-large-v3-turbo',
      response_format: 'json',
      language: 'en'
    });

    const text = transcription.text?.trim() || '';
    const matchedKeyword = detectUrgentKeyword(text);

    res.json({ text, matchedKeyword });
  } catch (err) {
    console.error('Whisper error:', err.message);
    res.status(500).json({ error: 'Transcription failed', details: err.message });
  } finally {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
});

app.post('/api/summarize', protect, async (req, res) => {
  const { title, transcript } = req.body;
  if (!transcript || !transcript.trim()) {
    return res.status(400).json({ error: 'Transcript is empty' });
  }

  try {
    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `You are an expert AI meeting analyst. Return ONLY valid JSON with exact keys:
          {
            "summary": "concise 2-3 sentence executive summary",
            "keyPoints": ["point 1", "point 2", "point 3"],
            "actionItems": ["action 1", "action 2"]
          }`
        },
        {
          role: 'user',
          content: `Meeting Title: ${title || 'Team Sync'}\n\nTranscript:\n${transcript}`
        }
      ]
    });

    const parsed = JSON.parse(completion.choices[0].message.content);
    res.json(parsed);
  } catch (err) {
    console.error('Summarization error:', err.message);
    res.status(500).json({ error: 'Summarization failed', details: err.message });
  }
});

app.post('/api/meetings', protect, async (req, res) => {
  try {
    const meeting = await Meeting.create({
      ...req.body,
      user: req.user.id
    });
    res.status(201).json(meeting);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/meetings', protect, async (req, res) => {
  try {
    const meetings = await Meeting.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(meetings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/meetings/:id', protect, async (req, res) => {
  try {
    const meeting = await Meeting.findOne({ _id: req.params.id, user: req.user.id });
    if (!meeting) return res.status(404).json({ error: 'Meeting not found' });
    res.json(meeting);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/meetings/:id', protect, async (req, res) => {
  try {
    await Meeting.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Connect MongoDB & Start Server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas (Meet Gist)');
    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));