import { useState, useEffect } from 'react';
import { Trash2, ArrowLeft } from 'lucide-react';
import api from '../api';

export default function PastMeetings({ initialSelected }) {
  const [meetings, setMeetings] = useState([]);
  const [selected, setSelected] = useState(initialSelected || null);
  const [activeTab, setActiveTab] = useState('summary');

  const fetchMeetings = async () => {
    try {
      const { data } = await api.get('/meetings');
      setMeetings(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    await api.delete(`/meetings/${id}`);
    setMeetings((prev) => prev.filter((m) => m._id !== id));
    if (selected?._id === id) setSelected(null);
  };

  if (selected) {
    return (
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-900 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to meetings
        </button>

        <article className="bg-white border border-zinc-200 rounded-lg p-7 sm:p-9">
          <header className="pb-5 border-b border-zinc-100">
            <h1 className="text-[24px] font-semibold tracking-tight text-zinc-900">
              {selected.title}
            </h1>
            <p className="text-[12px] text-zinc-500 mt-1.5">
              {new Date(selected.createdAt).toLocaleString()} · {selected.duration || '00:00'}
            </p>

            <div className="flex gap-5 mt-5">
              {['summary', 'slides', 'transcript'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[13px] font-medium pb-1 border-b-2 capitalize transition cursor-pointer ${
                    activeTab === tab
                      ? 'border-zinc-900 text-zinc-900'
                      : 'border-transparent text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  {tab === 'slides' ? `Slides (${selected.capturedSlides?.length || 0})` : tab}
                </button>
              ))}
            </div>
          </header>

          {activeTab === 'summary' && (
            <div className="mt-6 space-y-7">
              <section>
                <h2 className="text-[12px] font-semibold uppercase tracking-wide text-zinc-500 mb-2">
                  Summary
                </h2>
                <p className="text-[14px] text-zinc-800 leading-relaxed">{selected.summary}</p>
              </section>

              <section>
                <h2 className="text-[12px] font-semibold uppercase tracking-wide text-zinc-500 mb-2">
                  Key points
                </h2>
                <ul className="space-y-1.5 text-[14px] text-zinc-800 list-disc pl-5">
                  {selected.keyPoints?.map((p, i) => (
                    <li key={i} className="leading-relaxed">{p}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-[12px] font-semibold uppercase tracking-wide text-zinc-500 mb-2">
                  Action items
                </h2>
                <ul className="space-y-2 text-[14px] text-zinc-800">
                  {selected.actionItems?.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        className="mt-1 accent-zinc-900 rounded cursor-pointer"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {activeTab === 'slides' && (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selected.capturedSlides?.length ? (
                selected.capturedSlides.map((slide, i) => (
                  <div key={i} className="border border-zinc-200 rounded-md overflow-hidden">
                    <img src={slide.imageData} alt="Slide" className="w-full h-44 object-cover" />
                    <div className="px-3 py-2 flex items-center justify-between text-[12px] border-t border-zinc-100">
                      <span className="text-zinc-700">{slide.triggerKeyword}</span>
                      <span className="text-zinc-400 font-mono">{slide.timestamp}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-[13px] text-zinc-500">No slides captured for this meeting.</p>
              )}
            </div>
          )}

          {activeTab === 'transcript' && (
            <pre className="mt-6 p-4 rounded-md bg-zinc-50 border border-zinc-200 text-[12px] text-zinc-700 whitespace-pre-wrap font-mono leading-relaxed max-h-[460px] overflow-y-auto">
              {selected.transcript}
            </pre>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-baseline justify-between mb-5">
        <h1 className="text-[20px] font-semibold tracking-tight text-zinc-900">Meetings</h1>
        <span className="text-[12px] text-zinc-500">{meetings.length} saved</span>
      </div>

      {meetings.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-lg py-14 text-center">
          <p className="text-[14px] text-zinc-700 font-medium">No meetings yet</p>
          <p className="text-[13px] text-zinc-500 mt-1">
            Record a session in Live and click End & summarize to save it here.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-lg divide-y divide-zinc-100">
          {meetings.map((m) => (
            <div
              key={m._id}
              onClick={() => {
                setSelected(m);
                setActiveTab('summary');
              }}
              className="px-5 py-4 hover:bg-zinc-50 cursor-pointer transition flex items-start justify-between gap-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[14px] font-medium text-zinc-900 truncate">{m.title}</h2>
                  <span className="text-[12px] text-zinc-400 shrink-0 font-mono">
                    {m.duration || '00:00'}
                  </span>
                </div>
                <p className="text-[13px] text-zinc-500 mt-1 line-clamp-1">{m.summary}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0 text-[12px] text-zinc-400">
                <span className="hidden sm:inline">
                  {new Date(m.createdAt).toLocaleDateString()}
                </span>
                <button
                  onClick={(e) => handleDelete(m._id, e)}
                  className="text-zinc-400 hover:text-red-600 p-1 cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}