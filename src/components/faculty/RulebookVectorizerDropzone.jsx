import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Database,
  Trash2
} from 'lucide-react';
import { eventHubApi } from '../../api/client';
import StatusBadge from '../common/StatusBadge';

export default function RulebookVectorizerDropzone({
  event,
  onSyncCompleted
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [reindexing, setReindexing] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file.name.toLowerCase().endsWith('.pdf') && !file.name.toLowerCase().endsWith('.docx') && !file.name.toLowerCase().endsWith('.txt')) {
      setFeedback({ type: 'error', message: 'Only PDF, DOCX, or TXT rulebooks are supported.' });
      return;
    }

    setUploading(true);
    setFeedback(null);
    try {
      const res = await eventHubApi.uploadAiDocument(event.id, file);
      setFeedback({
        type: 'success',
        message: `"${file.name}" uploaded and chunked into Qdrant (${res.data.vectorCount} embeddings synced).`
      });
      if (onSyncCompleted) onSyncCompleted();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Upload failed.' });
    } finally {
      setUploading(false);
    }
  };

  const handleManualReindex = async () => {
    setReindexing(true);
    setFeedback(null);
    try {
      const res = await eventHubApi.reindexAiKnowledge(event.id);
      setFeedback({
        type: 'success',
        message: `Qdrant vector collection re-indexed! ${res.data.pointsSynced} points synced.`
      });
      if (onSyncCompleted) onSyncCompleted();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Re-index failed.' });
    } finally {
      setReindexing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow space-y-4">
      {/* Header & Qdrant Cloud Sync Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F3F4F6]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-[#111827]">
              Rulebook PDF Vectorizer & Knowledge Base
            </h3>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                event.qdrantIndexed
                  ? 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]'
                  : 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]'
              }`}
            >
              <Sparkles size={11} className={event.qdrantIndexed ? 'text-[#10B981]' : 'text-[#F59E0B]'} />
              {event.qdrantIndexed ? 'Qdrant Cloud Synced' : 'Indexing Pending'}
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Embed PDF documents into Qdrant collection <code>event_rulebooks_{event.id}</code>
          </p>
        </div>

        {/* Manual Re-Index Button */}
        <button
          onClick={handleManualReindex}
          disabled={reindexing || uploading}
          className="px-3 py-1.5 rounded-xl border border-[#E5E7EB] hover:border-orange-200 hover:bg-[#FFF7ED] text-xs font-bold text-[#111827] hover:text-[#FF6B00] flex items-center gap-1.5 transition-all self-start sm:self-auto disabled:opacity-50"
          title="Trigger POST /api/v1/events/{{eventId}}/ai-sync"
        >
          <RefreshCw size={13} className={reindexing ? 'animate-spin text-[#FF6B00]' : ''} />
          <span>Re-Index AI Knowledge</span>
        </button>
      </div>

      {/* Dropzone Container */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-[#FF6B00] bg-[#FFF7ED]'
            : 'border-[#E5E7EB] bg-[#F8F9FA]/70 hover:bg-[#F8F9FA] hover:border-[#FF6B00]/40'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept=".pdf,.docx,.txt"
          className="hidden"
        />

        <div className="w-12 h-12 rounded-2xl bg-white border border-[#E5E7EB] text-[#FF6B00] flex items-center justify-center mx-auto mb-3 shadow-2xs">
          {uploading ? (
            <RefreshCw size={24} className="animate-spin text-[#FF6B00]" />
          ) : (
            <UploadCloud size={24} />
          )}
        </div>

        <div className="text-xs font-bold text-[#111827]">
          {uploading
            ? 'Uploading and vectorizing into Qdrant Cloud...'
            : 'Click to upload or drag & drop event rulebook PDF'}
        </div>
        <p className="text-[11px] text-[#6B7280] mt-1">
          Supports .PDF, .DOCX, .TXT (Max 15MB) • Multipart field <code>document</code>
        </p>
      </div>

      {/* Status Feedback Toast/Banner */}
      {feedback && (
        <div
          className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 size={15} className="flex-shrink-0 text-[#10B981]" />
          ) : (
            <AlertCircle size={15} className="flex-shrink-0 text-[#EF4444]" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Uploaded Documents List */}
      <div>
        <div className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Active Vector Documents ({event.documents?.length || 0})</span>
          {event.qdrantSyncTime && (
            <span className="font-mono text-[10px] text-[#10B981] font-semibold">
              Last Sync: {event.qdrantSyncTime}
            </span>
          )}
        </div>

        {event.documents && event.documents.length > 0 ? (
          <div className="space-y-2">
            {event.documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-white border border-[#E5E7EB] flex items-center justify-center text-[#FF6B00] flex-shrink-0">
                    <FileText size={14} />
                  </div>
                  <div className="truncate">
                    <div className="font-bold text-[#111827] truncate">{doc.name}</div>
                    <div className="text-[10px] text-[#6B7280]">{doc.size} • Vectorized</div>
                  </div>
                </div>

                <StatusBadge status="Indexed" size="xs" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4 bg-[#F8F9FA] rounded-xl border border-dashed border-[#E5E7EB] text-xs text-[#6B7280]">
            No rulebook documents uploaded yet. Default guidelines are active.
          </div>
        )}
      </div>
    </div>
  );
}
