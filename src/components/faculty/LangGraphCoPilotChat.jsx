import React, { useState } from 'react';
import {
  Cpu,
  Send,
  Sparkles,
  Bot,
  User,
  Workflow,
  BarChart2,
  DollarSign,
  DoorOpen,
  RefreshCw,
  Layers,
  ChevronRight
} from 'lucide-react';
import { eventHubApi } from '../../api/client';

export default function LangGraphCoPilotChat({ event, events, onSelectEvent }) {
  const [query, setQuery] = useState('');
  const [threadId] = useState(`thread-${Math.random().toString(36).substring(2, 8)}`);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'agent',
      text: `Hello Professor! I am your **LangGraph Operations Co-Pilot** for **${event?.title}**. I have real-time read access to Redis counters, the budget ledger, and turnstile scanners. Ask me for financial reconciliations, live gate diagnostics, or operational health.`,
      nodes: ['EventSupervisor'],
      timestamp: 'Active'
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sampleQueries = [
    'What is the live budget and revenue status?',
    'Show live turnstile attendance & scan diagnostics',
    'Summarize operational readiness and Redis lock status'
  ];

  const handleSend = async (textToSend = query) => {
    if (!textToSend.trim() || loading) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuery('');
    setLoading(true);

    try {
      const res = await eventHubApi.queryFacultyCoPilot({
        eventId: event.id,
        query: textToSend,
        threadId
      });

      const agentMsg = {
        id: Date.now() + 1,
        sender: 'agent',
        text: res.data.response,
        nodes: res.data.agentExecutionGraph?.nodesVisited || ['SupervisorNode', 'ToolNode'],
        latency: res.data.latencyMs,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, agentMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'agent',
          text: `⚠️ Agent execution error: ${err.message}`,
          timestamp: 'Now'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-snow flex flex-col h-[650px] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#E5E7EB] bg-[#F8F9FA]/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#FF6B00] border border-orange-200 flex items-center justify-center flex-shrink-0">
            <Cpu size={17} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#111827] flex items-center gap-2">
              LangGraph Operations Co-Pilot
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Multi-Agent Graph
              </span>
            </h3>
            <p className="text-[11px] text-[#6B7280]">
              Autonomous orchestration connecting Redis, SQL ledger, and Qdrant
            </p>
          </div>
        </div>

        {/* Thread Info & Event Title */}
        <div className="text-right hidden sm:block">
          <div className="text-xs font-bold text-[#111827] truncate max-w-[200px]">
            {event?.title}
          </div>
          <div className="text-[10px] font-mono text-[#6B7280]">
            thread: {threadId}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'agent' && (
              <div className="w-7 h-7 rounded-lg bg-orange-50 text-[#FF6B00] border border-orange-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Workflow size={14} />
              </div>
            )}

            <div className={`max-w-[85%] space-y-2 ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[#111827] text-white rounded-tr-xs shadow-snow font-medium'
                    : 'bg-[#F8F9FA] text-[#111827] border border-[#E5E7EB] rounded-tl-xs whitespace-pre-line'
                }`}
              >
                {m.text}
              </div>

              {/* Execution Graph Nodes Visited */}
              {m.nodes && m.nodes.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap text-[10px]">
                  <span className="text-[#9CA3AF] font-bold uppercase tracking-wider">
                    Graph Path:
                  </span>
                  {m.nodes.map((node, i) => (
                    <span
                      key={i}
                      className="px-1.5 py-0.5 rounded bg-white border border-[#E5E7EB] text-[#4B5563] font-mono"
                    >
                      {node}
                    </span>
                  ))}
                  {m.latency && (
                    <span className="text-[#10B981] font-mono font-semibold ml-1">
                      ({m.latency})
                    </span>
                  )}
                </div>
              )}

              <div
                className={`text-[10px] text-[#9CA3AF] px-1 ${
                  m.sender === 'user' ? 'text-right' : 'text-left'
                }`}
              >
                {m.timestamp}
              </div>
            </div>

            {m.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-[#FF6B00] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <User size={14} />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 items-center">
            <div className="w-7 h-7 rounded-lg bg-orange-50 text-[#FF6B00] border border-orange-200 flex items-center justify-center animate-pulse">
              <Workflow size={14} />
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] text-xs text-[#6B7280] flex items-center gap-2">
              <RefreshCw size={12} className="animate-spin text-[#FF6B00]" />
              <span>Routing query through LangGraph state machine...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="px-4 py-2 bg-[#F8F9FA] border-t border-[#E5E7EB] flex items-center gap-2 overflow-x-auto">
        <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider flex-shrink-0">
          Agent Tools:
        </span>
        {sampleQueries.map((sq, i) => (
          <button
            key={i}
            onClick={() => handleSend(sq)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-white hover:bg-[#FFF7ED] text-[#111827] hover:text-[#FF6B00] border border-[#E5E7EB] hover:border-[#FFEDD5] whitespace-nowrap transition-colors flex-shrink-0"
          >
            {sq}
          </button>
        ))}
      </div>

      {/* Input */}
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
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask co-pilot about ticket revenue, gate throughput, or catering counts..."
            className="flex-1 px-3.5 py-2 text-xs bg-[#F8F9FA] hover:bg-[#F3F4F6] focus:bg-white text-[#111827] placeholder-[#9CA3AF] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
          />
          <button
            type="submit"
            disabled={!query.trim() || loading}
            className="p-2 rounded-xl bg-[#111827] hover:bg-black text-white transition-all shadow-snow disabled:opacity-40"
            title="Execute agent graph"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
