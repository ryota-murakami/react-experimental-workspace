import { Check, CheckCheck } from 'lucide-react'
import type React from 'react'

import { cn } from '@/lib/utils'

import type { Message } from './types'

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  return (
    <div className={cn('flex w-full', isOwn ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'flex max-w-[70%] flex-col',
          isOwn ? 'items-end' : 'items-start',
        )}
      >
        <div
          className={cn(
            'rounded-2xl px-4 py-2 shadow-sm',
            isOwn
              ? 'bg-primary text-primary-foreground rounded-br-md'
              : 'bg-muted text-foreground rounded-bl-md',
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>

          {/* Images */}
          {message.images && message.images.length > 0 && (
            <div className="mt-2 space-y-2">
              {message.images.map((image, idx) => (
                <img
                  key={idx}
                  src={image}
                  alt={`Attachment ${idx + 1}`}
                  className="h-auto max-h-64 max-w-full rounded-lg object-cover"
                />
              ))}
            </div>
          )}

          {/* Links */}
          {message.links && message.links.length > 0 && (
            <div className="mt-2 space-y-2">
              {message.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'block rounded-lg border p-3 transition-colors',
                    isOwn
                      ? 'border-primary-foreground/20 hover:bg-primary-foreground/10'
                      : 'border-border hover:bg-muted/80',
                  )}
                >
                  <p className="text-sm font-medium">{link.title}</p>
                  <p className="mt-1 truncate text-xs opacity-70">{link.url}</p>
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="mt-1 flex items-center gap-1 px-1">
          <time className="text-muted-foreground text-xs">
            {formatTime(message.createdAt)}
          </time>
          {isOwn && (
            <span className="text-muted-foreground text-xs">
              {message.read ? (
                <CheckCheck className="text-primary h-3 w-3" />
              ) : (
                <Check className="h-3 w-3" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default MessageBubble
