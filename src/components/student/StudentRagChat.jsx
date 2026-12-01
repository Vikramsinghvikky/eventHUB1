import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  ShieldCheck,
  FileText,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { eventHubApi } from '../../api/client';

export default function StudentRagChat({ events, activeEvent, onSelectEvent }) {
  const [selectedEventId, setSelectedEventId] = useState(
    activeEvent?.id || events[0]?.id || ''
  );
  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "👋 Hi! I'm your **EventHub RAG Assistant**. Ask me anything about event rulebooks, team size limits, fee structures, or reporting guidelines.",
      citations: [],
      timestamp: 'Just now'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // Sync eventId when activeEvent prop changes
  React.useEffect(() => {
    if (activeEvent?.id) {
      setSelectedEventId(activeEvent.id);
    }
  }, [activeEvent]);

  const currentEvent = events.find((e) => e.id === selectedEventId) || events[0];

  const quickQuestions = [
    'What is the team size and registration fee?',
    'What are the official rules and requirements?',
    'Where is the venue and reporting time?',
    'Are hardware prototypes allowed?'
  ];

  const handleSend = async (queryText = inputQuery) => {
    if (!queryText.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await eventHubApi.queryStudentRag({
        eventId: selectedEventId,
        question: queryText
      });

      const aiResponse = {
        id: Date.now() + 1,
        sender: 'ai',
        text: res.data.answer,
        citations: res.data.citations || [],
        piiProtected: res.data.piiProtected,
        qdrantLatency: res.data.qdrantLatencyMs,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiResponse]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: `⚠️ Error querying vector index: ${err.message}. Please try again.`,
          timestamp: 'Now'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-snow flex flex-col h-[650px] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#E5E7EB] bg-[#F8F9FA]/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] flex items-center justify-center flex-shrink-0">
            <Sparkles size={16} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
              Rulebook RAG Assistant
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                Qdrant Hybrid
              </span>
            </h3>
            <p className="text-[11px] text-[#6B7280]">
              Semantic vector search with automatic PII privacy guardrails
            </p>
          </div>
        </div>

        {/* Event Selector */}
        <select
          value={selectedEventId}
          onChange={(e) => {
            setSelectedEventId(e.target.value);
            const found = events.find((evt) => evt.id === e.target.value);
            if (found && onSelectEvent) onSelectEvent(found);
          }}
          className="text-xs font-semibold px-2.5 py-1.5 bg-white rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00] max-w-[200px] truncate"
        >
          {events.map((evt) => (
            <option key={evt.id} value={evt.id}>
              {evt.title}
            </option>
          ))}
        </select>
      </div>

      {/* Active Event Banner & Guardrail Status */}
      <div className="px-4 py-2 bg-gradient-to-r from-orange-50/50 via-white to-blue-50/40 border-b border-[#F3F4F6] flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-[#111827]">
          <FileText size={13} className="text-[#FF6B00]" />
          <span className="font-semibold truncate max-w-xs">{currentEvent?.title}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-[#065F46] font-medium bg-[#ECFDF5] px-2 py-0.5 rounded-full border border-[#A7F3D0]/70">
          <ShieldCheck size={12} className="text-[#10B981]" />
          <span>PII Masking Active</span>
        </div>
      </div>

      {/* Messages Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot size={15} />
              </div>
            )}

            <div className={`max-w-[82%] space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#FF6B00] text-white rounded-tr-xs shadow-snow font-medium'
                    : 'bg-[#F8F9FA] text-[#111827] border border-[#E5E7EB] rounded-tl-xs whitespace-pre-line'
                }`}
              >
                {msg.text}
              </div>

              {/* Citations & Metadata */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider flex items-center gap-1">
                    <FileText size={10} className="text-[#FF6B00]" />
                    Retrieved Rulebook Citations ({msg.qdrantLatency})
                  </div>
                  {msg.citations.map((c, i) => (
                    <div
                      key={i}
                      className="text-[11px] p-2 rounded-xl bg-orange-50/60 border border-orange-200/70 text-[#9A3412] flex items-center justify-between"
                    >
                      <span className="font-medium truncate">{c.section}</span>
                      <span className="font-mono text-[10px] font-bold bg-white px-1.5 py-0.5 rounded border border-orange-200">
                        score: {c.score}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div
                className={`text-[10px] text-[#9CA3AF] px-1 ${
                  msg.sender === 'user' ? 'text-right' : 'text-left'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-gray-900 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <User size={14} />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 items-center">
            <div className="w-7 h-7 rounded-lg bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] flex items-center justify-center animate-pulse">
              <Bot size={15} />
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] text-xs text-[#6B7280] flex items-center gap-2">
              <RefreshCw size={12} className="animate-spin text-[#FF6B00]" />
              <span>Embedding query & querying Qdrant vectors...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Quick Questions Chips */}
      <div className="px-4 py-2 bg-[#F8F9FA] border-t border-[#E5E7EB] flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider flex-shrink-0">
          Suggestions:
        </span>
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(q)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-white hover:bg-[#FFF7ED] text-[#111827] hover:text-[#FF6B00] border border-[#E5E7EB] hover:border-[#FFEDD5] whitespace-nowrap transition-colors flex-shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Input Bar */}
      <div className="p-3 border-t border-[#E5E7EB] bg-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about team size, registration fee, judging rubric..."
            className="flex-1 px-3.5 py-2 text-xs bg-[#F8F9FA] hover:bg-[#F3F4F6] focus:bg-white text-[#111827] placeholder-[#9CA3AF] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isLoading}
            className="p-2 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white transition-all shadow-orange-glow disabled:opacity-40 disabled:cursor-not-allowed"
            title="Send query"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
