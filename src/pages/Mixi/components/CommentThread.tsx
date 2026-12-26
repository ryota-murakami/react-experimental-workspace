import { Reply } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

import type { Comment } from './DiaryFeed'

interface CommentThreadProps {
  comment: Comment
  onReply: (content: string) => void
}

const CommentThread: React.FC<CommentThreadProps> = ({ comment, onReply }) => {
  const [showReplyInput, setShowReplyInput] = useState(false)
  const [replyContent, setReplyContent] = useState('')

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

  const handleReplySubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!replyContent.trim()) return
    onReply(replyContent.trim())
    setReplyContent('')
    setShowReplyInput(false)
  }

  return (
    <div className="space-y-3">
      {/* Main Comment */}
      <div className="flex gap-3">
        <img
          src={comment.author.avatar}
          alt={comment.author.name}
          className="h-8 w-8 flex-shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="bg-muted rounded-lg p-3">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-foreground text-sm font-semibold">
                {comment.author.name}
              </span>
              <time className="text-muted-foreground text-xs">
                {formatTime(comment.createdAt)}
              </time>
            </div>
            <p className="text-foreground text-sm leading-relaxed">
              {comment.content}
            </p>
          </div>
          <button
            onClick={() => setShowReplyInput(!showReplyInput)}
            className="text-muted-foreground hover:text-foreground mt-2 flex min-h-[32px] items-center gap-1 rounded px-2 py-1 text-xs transition-colors"
          >
            <Reply className="h-3 w-3" />
            Reply
          </button>

          {/* Reply Input */}
          {showReplyInput && (
            <form onSubmit={handleReplySubmit} className="mt-2 flex gap-2">
              <input
                type="text"
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write a reply..."
                className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[36px] flex-1 rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-offset-2 focus:outline-none"
              />
              <Button
                type="submit"
                disabled={!replyContent.trim()}
                size="sm"
                className="min-h-[36px]"
              >
                Reply
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="border-muted ml-11 space-y-3 border-l-2 pl-4">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="flex gap-3">
              <img
                src={reply.author.avatar}
                alt={reply.author.name}
                className="h-8 w-8 flex-shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="bg-muted rounded-lg p-3">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-foreground text-sm font-semibold">
                      {reply.author.name}
                    </span>
                    <time className="text-muted-foreground text-xs">
                      {formatTime(reply.createdAt)}
                    </time>
                  </div>
                  <p className="text-foreground text-sm leading-relaxed">
                    {reply.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CommentThread
