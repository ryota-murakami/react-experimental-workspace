import { Heart } from 'lucide-react'
import type React from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { StatusUpdate } from './types'

interface StatusCardProps {
  status: StatusUpdate
  onLike: () => void
}

const StatusCard: React.FC<StatusCardProps> = ({ status, onLike }) => {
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

  return (
    <div className="bg-card border-border rounded-lg border p-4 transition-shadow hover:shadow-md">
      <div className="flex items-start gap-3">
        <img
          src={status.author.avatar}
          alt={status.author.name}
          className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <h3 className="text-foreground font-semibold">
              {status.author.name}
            </h3>
            <time className="text-muted-foreground text-xs">
              {formatTime(status.createdAt)}
            </time>
          </div>
          <p className="text-foreground mb-3 leading-relaxed whitespace-pre-wrap">
            {status.content}
          </p>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onLike}
              className={cn(
                'flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-2',
                status.liked && 'text-red-500 hover:text-red-600',
              )}
            >
              <Heart
                className={cn('h-4 w-4', status.liked && 'fill-current')}
              />
              {status.likes > 0 && (
                <span className="text-sm">{status.likes}</span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatusCard
