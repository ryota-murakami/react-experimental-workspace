import type React from 'react'

import { cn } from '@/lib/utils'

import type { Conversation } from './types'

interface ConversationCardProps {
  conversation: Conversation
  onClick: () => void
}

const ConversationCard: React.FC<ConversationCardProps> = ({
  conversation,
  onClick,
}) => {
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
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      className={cn(
        'bg-card border-border cursor-pointer rounded-lg border p-4 transition-shadow hover:shadow-md',
        conversation.unreadCount > 0 && 'bg-primary/5 border-primary/20',
      )}
    >
      <div className="flex items-start gap-4">
        <img
          src={conversation.participant.avatar}
          alt={conversation.participant.name}
          className="h-12 w-12 flex-shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between">
            <h3 className="text-foreground font-semibold">
              {conversation.participant.name}
            </h3>
            {conversation.lastMessage && (
              <time className="text-muted-foreground flex-shrink-0 text-xs">
                {formatTime(conversation.lastMessage.createdAt)}
              </time>
            )}
          </div>
          {conversation.lastMessage && (
            <p className="text-muted-foreground line-clamp-2 text-sm">
              {conversation.lastMessage.sender.id === 'current-user'
                ? 'You: '
                : ''}
              {conversation.lastMessage.content}
            </p>
          )}
        </div>
        {conversation.unreadCount > 0 && (
          <div className="bg-primary text-primary-foreground flex h-5 min-w-[20px] flex-shrink-0 items-center justify-center rounded-full px-2 text-xs font-medium">
            {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
          </div>
        )}
      </div>
    </div>
  )
}

export default ConversationCard
