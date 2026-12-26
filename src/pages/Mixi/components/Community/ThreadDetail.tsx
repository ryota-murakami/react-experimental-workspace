import { ArrowLeft, Pin, Lock, Reply } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

import CommentThread from '../CommentThread'

import type { Comment, Thread } from './types'

interface ThreadDetailProps {
  thread: Thread
  onBack: () => void
  onCommentAdd: (content: string) => void
  onReplyAdd: (commentId: string, content: string) => void
}

const ThreadDetail: React.FC<ThreadDetailProps> = ({
  thread,
  onBack,
  onCommentAdd,
  onReplyAdd,
}) => {
  const [showCommentInput, setShowCommentInput] = useState(false)
  const [commentInput, setCommentInput] = useState('')

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const handleCommentSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!commentInput.trim()) return
    onCommentAdd(commentInput.trim())
    setCommentInput('')
    setShowCommentInput(false)
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="text-muted-foreground hover:text-foreground flex min-h-[44px] items-center gap-2 transition-colors"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Back to threads</span>
      </button>

      {/* Thread */}
      <article className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="mb-4 flex items-start gap-4">
            <img
              src={thread.author.avatar}
              alt={thread.author.name}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center gap-2">
                {thread.pinned && (
                  <Pin className="text-primary h-4 w-4 fill-current" />
                )}
                {thread.locked && (
                  <Lock className="text-muted-foreground h-4 w-4" />
                )}
                <h1 className="text-foreground text-2xl font-bold">
                  {thread.title}
                </h1>
              </div>
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <span className="font-medium">{thread.author.name}</span>
                <span>·</span>
                <time>{formatTime(thread.createdAt)}</time>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">
            {thread.content}
          </p>
        </div>

        {/* Comments Section */}
        <div className="border-border border-t px-6 py-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-foreground text-lg font-semibold">
              Comments ({thread.commentCount})
            </h2>
            {!thread.locked && (
              <Button
                onClick={() => setShowCommentInput(!showCommentInput)}
                size="sm"
                className="min-h-[44px]"
              >
                <Reply className="mr-2 h-4 w-4" />
                Add Comment
              </Button>
            )}
          </div>

          {/* Comment Input */}
          {showCommentInput && !thread.locked && (
            <form onSubmit={handleCommentSubmit} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Write a comment..."
                  className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] flex-1 rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                />
                <Button
                  type="submit"
                  disabled={!commentInput.trim()}
                  size="lg"
                  className="min-h-[44px]"
                >
                  Post
                </Button>
              </div>
            </form>
          )}

          {/* Comments */}
          {thread.comments.length > 0 ? (
            <div className="space-y-4">
              {thread.comments.map((comment) => (
                <CommentThread
                  key={comment.id}
                  comment={comment as Comment & { replies?: Comment[] }}
                  onReply={(content) => onReplyAdd(comment.id, content)}
                />
              ))}
            </div>
          ) : (
            <div className="text-muted-foreground py-8 text-center">
              <p>No comments yet. Be the first to comment!</p>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}

export default ThreadDetail
