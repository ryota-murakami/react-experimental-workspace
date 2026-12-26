import { MessageSquare, Pin, Lock } from 'lucide-react'
import type React from 'react'

import { cn } from '@/lib/utils'

import type { Thread } from './types'

interface ThreadCardProps {
  thread: Thread
  onClick: () => void
}

const ThreadCard: React.FC<ThreadCardProps> = ({ thread, onClick }) => {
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

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <div
      className={cn(
        'bg-card border-border cursor-pointer rounded-lg border p-4 transition-shadow hover:shadow-md',
        thread.pinned && 'border-primary/50 bg-primary/5',
      )}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className="flex items-start gap-3">
        <img
          src={thread.author.avatar}
          alt={thread.author.name}
          className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            {thread.pinned && (
              <Pin className="text-primary h-4 w-4 fill-current" />
            )}
            {thread.locked && (
              <Lock className="text-muted-foreground h-4 w-4" />
            )}
            <h3 className="text-foreground truncate font-semibold">
              {thread.title}
            </h3>
          </div>
          <p className="text-muted-foreground mb-2 line-clamp-2 text-sm">
            {thread.content}
          </p>
          <div className="text-muted-foreground flex items-center gap-4 text-xs">
            <span>{thread.author.name}</span>
            <span>·</span>
            <time>{formatTime(thread.lastCommentAt || thread.updatedAt)}</time>
            <span>·</span>
            <div className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              <span>{thread.commentCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThreadCard
