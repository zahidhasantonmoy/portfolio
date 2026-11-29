'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';

interface PostStatusToggleProps {
  postId: string;
  initialStatus: string;
}

export default function PostStatusToggle({
  postId,
  initialStatus,
}: PostStatusToggleProps) {
  const [status, setStatus] = useState(initialStatus);
  const [loading, setLoading] = useState(false);

  const toggleStatus = async () => {
    if (loading) return;

    const nextStatus = status === 'published' ? 'draft' : 'published';
    const previousStatus = status;

    setStatus(nextStatus);
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/posts/${postId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: nextStatus,
          published_at: nextStatus === 'published' ? new Date().toISOString() : null,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to update status');
      }

      toast.success(
        nextStatus === 'published'
          ? previousStatus === 'scheduled'
            ? 'Scheduled post published live!'
            : 'Post published live!'
          : 'Post moved to draft.'
      );
    } catch (err: any) {
      setStatus(previousStatus);
      toast.error(err?.message || 'Error updating status');
    } finally {
      setLoading(false);
    }
  };

  const isPublished = status === 'published';
  const isScheduled = status === 'scheduled';

  return (
    <button
      type="button"
      onClick={toggleStatus}
      disabled={loading}
      title={
        isScheduled
          ? 'Currently scheduled — click to publish live immediately'
          : `Click to switch to ${isPublished ? 'draft' : 'published'}`
      }
      className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-semibold border transition ${
        loading ? 'opacity-60 cursor-wait' : 'cursor-pointer hover:brightness-110'
      } ${
        isPublished
          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
          : isScheduled
            ? 'bg-blue-500/10 text-blue-500 border-blue-500/30'
            : 'bg-amber-500/10 text-amber-500 border-amber-500/30'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isPublished
            ? 'bg-emerald-500'
            : isScheduled
              ? 'bg-blue-500 animate-pulse'
              : 'bg-amber-500'
        }`}
      />
      <span className="capitalize">{status}</span>
    </button>
  );
}
