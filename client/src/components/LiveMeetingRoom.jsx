import { useState, useRef, useEffect } from 'react';
import { io } from 'socket.io-client';
import { MonitorUp, Camera, Loader2 } from 'lucide-react';
import api, { API_URL } from '../api';

export default function LiveMeetingRoom({ onMeetingSaved }) {
  const [title, setTitle] = useState('Weekly Engineering Sync');
  const [isSharing, setIsSharing] = useState(false);
  const [hasTabAudio, setHasTabAudio] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [manualText, setManualText] = useState('');
  const [flashCapture, setFlashCapture] = useState(false);

  const [transcriptLines, setTranscriptLines] = useState([]);
  const [urgencyAlerts, setUrgencyAlerts] = useState([]);
  const [capturedSlides, setCapturedSlides] = useState([]);
  const [seconds, setSeconds] = useState(0);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const screenStreamRef = useRef(null);
  const micStreamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordIntervalRef = useRef(null);
  const socketRef = useRef(null);
  const meetingIdRef = useRef(`room-${Date.now()}`);
  const transcriptEndRef = useRef(null);
  const secondsRef = useRef(0);

  useEffect(() => {
    secondsRef.current = seconds;
  }, [seconds]);

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const captureSlide = (triggerKeyword = 'Manual') => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth) return;

    setFlashCapture(false);
    setTimeout(() => setFlashCapture(true), 10);
    setTimeout(() => setFlashCapture(false), 520);

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL('image/jpeg', 0.65);
    const timestamp = formatTime(secondsRef.current);
    setCapturedSlides((prev) => [{ imageData, triggerKeyword, timestamp }, ...prev]);
  };

  useEffect(() => {
    socketRef.current = io(API_URL);
    socketRef.current.emit('join-meeting', meetingIdRef.current);

    socketRef.current.on('transcript-updated', ({ text, timestamp }) => {
      setTranscriptLines((prev) => [...prev, { text, timestamp }]);
    });

    socketRef.current.on('urgency-detected', (alert) => {
      setUrgencyAlerts((prev) => [alert, ...prev]);
      captureSlide(alert.keyword);
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcriptLines]);

  useEffect(() => {
    if (!isRecording && !isSharing) return;
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [isRecording, isSharing]);

  const startScreenShare = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: true,
      });
      screenStreamRef.current = stream;
      setHasTabAudio(stream.getAudioTracks().length > 0);
      if (videoRef.current) videoRef.current.srcObject = stream;
      setIsSharing(true);

      stream.getVideoTracks()[0].onended = () => {
        setIsSharing(false);
        setHasTabAudio(false);
        screenStreamRef.current = null;
      };
    } catch (err) {
      console.error('Screen share cancelled:', err);
    }
  };

  const stopScreenShare = () => {
    screenStreamRef.current?.getTracks().forEach((t) => t.stop());
    screenStreamRef.current = null;
    setIsSharing(false);
    setHasTabAudio(false);
  };

  const stopRecording = () => {
    if (recordIntervalRef.current) {
      clearInterval(recordIntervalRef.current);
      recordIntervalRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    micStreamRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setIsRecording(false);
  };

  const toggleRecording = async () => {
    if (isRecording) {
      stopRecording();
      return;
    }

    try {
      const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = micStream;

      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;
      const destination = audioCtx.createMediaStreamDestination();

      const micSource = audioCtx.createMediaStreamSource(micStream);
      micSource.connect(destination);

      const tabAudioTracks = screenStreamRef.current?.getAudioTracks() || [];
      if (tabAudioTracks.length > 0) {
        const tabAudioStream = new MediaStream(tabAudioTracks);
        const tabSource = audioCtx.createMediaStreamSource(tabAudioStream);
        tabSource.connect(destination);
      }

      const recordChunk = () => {
        const chunks = [];
        const recorder = new MediaRecorder(destination.stream, { mimeType: 'audio/webm' });
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunks.push(e.data);
        };

        recorder.onstop = async () => {
          if (chunks.length === 0) return;
          const blob = new Blob(chunks, { type: 'audio/webm' });
          if (blob.size < 2000) return;

          const formData = new FormData();
          formData.append('audio', blob, 'chunk.webm');
          try {
            const { data } = await api.post('/transcribe', formData, {
              headers: { 'Content-Type': 'multipart/form-data' },
            });
            if (data.text && data.text.trim().length > 1) {
              socketRef.current.emit('live-transcript-chunk', {
                meetingId: meetingIdRef.current,
                text: data.text.trim(),
                timestamp: formatTime(secondsRef.current),
              });
            }
          } catch (err) {
            console.error('Transcription chunk failed:', err);
          }
        };

        recorder.start();
        setTimeout(() => {
          if (recorder.state !== 'inactive') recorder.stop();
        }, 7800);
      };

      recordChunk();
      recordIntervalRef.current = setInterval(recordChunk, 8000);
      setIsRecording(true);
    } catch {
      alert('Microphone permission is required for live recording.');
    }
  };

  const sendManualTranscript = (e) => {
    e.preventDefault();
    if (!manualText.trim()) return;
    socketRef.current.emit('live-transcript-chunk', {
      meetingId: meetingIdRef.current,
      text: manualText.trim(),
      timestamp: formatTime(secondsRef.current),
    });
    setManualText('');
  };

  const endAndSummarize = async () => {
    const fullTranscript = transcriptLines.map((l) => `[${l.timestamp}] ${l.text}`).join('\n');
    if (!fullTranscript.trim()) {
      alert('Record or add at least one line to the transcript before ending.');
      return;
    }

    setIsSummarizing(true);
    try {
      if (isRecording) stopRecording();
      if (isSharing) stopScreenShare();

      const { data: ai } = await api.post('/summarize', {
        title,
        transcript: fullTranscript,
      });

      const { data: saved } = await api.post('/meetings', {
        title,
        transcript: fullTranscript,
        urgencyAlerts,
        capturedSlides,
        summary: ai.summary,
        keyPoints: ai.keyPoints || [],
        actionItems: ai.actionItems || [],
        duration: formatTime(secondsRef.current),
      });

      onMeetingSaved(saved);
    } catch (err) {
      alert(err.response?.data?.error || 'Could not summarize meeting.');
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <canvas ref={canvasRef} className="hidden" />

      {/* Meeting Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border">
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Meeting title"
            placeholder="Untitled meeting"
            className="text-[22px] font-semibold tracking-[-0.015em] text-on-surface bg-transparent border border-transparent hover:border-border focus:border-accent focus:bg-surface rounded-[6px] px-2 py-1 -ml-2 w-full max-w-md focus:outline-none transition-colors"
          />
          <div className="inline-flex items-center gap-2 shrink-0 px-2.5 py-1 rounded-[6px] bg-surface border border-border">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isRecording ? 'bg-recording rec-pulse' : 'bg-border-strong'
              }`}
            />
            <span className="text-[12px] font-medium text-on-surface">
              {isRecording ? 'Recording' : 'Ready'}
            </span>
            <span className="text-border-strong">|</span>
            <span className="text-[12px] font-medium text-muted tabular-nums font-mono">
              {formatTime(seconds)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={isSharing ? stopScreenShare : startScreenShare}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-surface text-on-surface border border-border hover:border-border-strong hover:bg-surface-subtle text-[13px] font-medium transition cursor-pointer"
          >
            <MonitorUp className="w-3.5 h-3.5 text-muted" />
            {isSharing ? 'Stop Share' : 'Share Screen'}
          </button>

          <button
            type="button"
            onClick={toggleRecording}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-[6px] bg-surface text-on-surface border border-border hover:border-border-strong hover:bg-surface-subtle text-[13px] font-medium transition cursor-pointer"
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isRecording ? 'bg-recording rec-pulse' : 'bg-recording'
              }`}
            />
            {isRecording ? 'Pause' : 'Record'}
          </button>

          <button
            type="button"
            onClick={() => captureSlide('Manual')}
            disabled={!isSharing}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-surface text-on-surface border border-border hover:border-border-strong hover:bg-surface-subtle disabled:opacity-40 text-[13px] font-medium transition cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5 text-muted" />
            Capture Slide
          </button>

          <button
            type="button"
            onClick={endAndSummarize}
            disabled={isSummarizing}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[6px] bg-primary text-on-primary border border-primary hover:bg-accent hover:border-accent disabled:opacity-60 text-[13px] font-medium transition cursor-pointer"
          >
            {isSummarizing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            End & Summarize
          </button>
        </div>
      </header>

      {/* Split-Pane Workspace (60% Left / 40% Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Screen Share & Captured Slides */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div
            className={`bg-surface border border-border rounded-[8px] overflow-hidden flex flex-col transition-shadow ${
              flashCapture ? 'capture-flash' : ''
            }`}
          >
            <div className="px-4 py-2.5 border-b border-border flex items-center justify-between bg-surface">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isSharing ? 'bg-accent' : 'bg-border-strong'
                  }`}
                />
                <span className="text-[12px] font-medium text-on-surface">
                  {isSharing ? 'Screen share active' : 'No screen shared'}
                </span>
                {isSharing && hasTabAudio && (
                  <>
                    <span className="text-border-strong">·</span>
                    <span className="text-[12px] text-muted">Tab audio connected</span>
                  </>
                )}
              </div>
              <span className="text-[11px] font-medium text-on-accent-subtle bg-accent-subtle px-2 py-0.5 rounded-[4px]">
                Auto-capture on
              </span>
            </div>

            <div className="aspect-video bg-canvas relative overflow-hidden flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-contain ${isSharing ? 'block' : 'hidden'}`}
              />
              {!isSharing && (
                <div className="text-center p-6">
                  <p className="text-[13px] text-on-surface font-medium">Share a screen to begin</p>
                  <p className="text-[12px] text-muted mt-1">
                    Share a Google Meet tab with audio to transcribe everyone on the call.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Captured Slides Strip */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-medium text-on-surface">Captured Slides</h2>
              <span className="text-[12px] text-muted tabular-nums">
                {capturedSlides.length} captured
              </span>
            </div>

            {capturedSlides.length === 0 ? (
              <div className="border border-dashed border-border-strong rounded-[8px] py-6 text-center text-[12px] text-muted bg-surface/50">
                Slides captured manually or by urgent keywords will appear here.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {capturedSlides.map((slide, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-1 transcript-enter"
                  >
                    <div
                      className={`bg-surface rounded-[6px] overflow-hidden aspect-video border ${
                        idx === 0 ? 'border-2 border-accent' : 'border-border'
                      }`}
                    >
                      <img
                        src={slide.imageData}
                        alt={slide.triggerKeyword}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-1 px-0.5 text-[11px]">
                      <span className="font-medium text-on-surface truncate">
                        {slide.triggerKeyword}
                      </span>
                      <span className="text-muted tabular-nums font-mono">{slide.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Transcript */}
        <aside
          className="lg:col-span-5 bg-surface border border-border rounded-[8px] flex flex-col overflow-hidden"
          style={{ height: '620px' }}
        >
          <header className="px-4 py-2.5 border-b border-border flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-semibold text-on-surface">Live Transcript</h2>
              {isRecording && (
                <div className="flex items-end gap-0.5 h-3.5 px-1.5 py-0.5 rounded bg-accent-subtle">
                  <span className="w-0.5 h-2 bg-accent rounded-full wave-bar" style={{ animationDelay: '0ms' }} />
                  <span className="w-0.5 h-3.5 bg-accent rounded-full wave-bar" style={{ animationDelay: '140ms' }} />
                  <span className="w-0.5 h-1.5 bg-accent rounded-full wave-bar" style={{ animationDelay: '280ms' }} />
                  <span className="w-0.5 h-3 bg-accent rounded-full wave-bar" style={{ animationDelay: '90ms' }} />
                </div>
              )}
            </div>
            {urgencyAlerts.length > 0 ? (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-urgent text-on-urgent border border-urgent-border/40">
                {urgencyAlerts.length} flagged
              </span>
            ) : (
              <span className="text-[12px] text-muted">{transcriptLines.length} lines</span>
            )}
          </header>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {transcriptLines.length === 0 && (
              <p className="text-[12px] text-muted py-10 text-center">
                Start recording or add a note below to begin the live transcript.
              </p>
            )}
            {transcriptLines.map((line, i) => {
              const alert = urgencyAlerts.find(
                (a) => a.snippet === line.text && a.timestamp === line.timestamp
              );
              return (
                <div
                  key={i}
                  className={`flex flex-col gap-1 transcript-enter ${
                    alert
                      ? 'bg-urgent border-l-2 border-urgent-border pl-3 pr-3 py-2 rounded-r-[6px]'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {alert && (
                        <span className="text-[11px] font-medium px-1.5 py-0.5 rounded-[4px] bg-surface text-on-urgent border border-border">
                          {alert.keyword}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-muted tabular-nums font-mono">
                      {line.timestamp}
                    </span>
                  </div>
                  <p className={`text-[13px] leading-relaxed ${alert ? 'text-on-surface' : 'text-on-surface-subtle'}`}>
                    {line.text}
                  </p>
                </div>
              );
            })}
            <div ref={transcriptEndRef} />
          </div>

          <form
            onSubmit={sendManualTranscript}
            className="p-2.5 border-t border-border bg-surface flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Add a note or highlight..."
              aria-label="Add a note to transcript"
              className="flex-1 px-3 py-2 rounded-[6px] bg-canvas text-on-surface text-[13px] border border-border hover:border-border-strong placeholder:text-muted focus:outline-none focus:bg-surface focus:border-accent transition-colors"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-[6px] bg-primary text-on-primary border border-primary hover:bg-accent hover:border-accent text-[12px] font-medium transition cursor-pointer shrink-0"
            >
              Add
            </button>
          </form>
        </aside>
      </section>
    </div>
  );
}