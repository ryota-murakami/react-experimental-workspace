import { Users, MessageSquare, ArrowRight } from 'lucide-react'
import type React from 'react'

import { Button } from '@/components/ui/button'

import type { Community } from './types'

interface CommunityCardProps {
  community: Community
  onJoin: () => void
  onLeave: () => void
  onClick: () => void
}

const CommunityCard: React.FC<CommunityCardProps> = ({
  community,
  onJoin,
  onLeave,
  onClick,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <div
      className="bg-card border-border cursor-pointer rounded-xl border p-6 shadow-sm transition-shadow hover:shadow-md"
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      {/* Header */}
      <div className="mb-4 flex items-start gap-4">
        <div className="flex-shrink-0 text-4xl">{community.icon || '👥'}</div>
        <div className="min-w-0 flex-1">
          <h3 className="text-foreground mb-1 text-lg font-semibold">
            {community.name}
          </h3>
          {community.category && (
            <span className="text-muted-foreground bg-muted rounded px-2 py-1 text-xs">
              {community.category}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
        {community.description}
      </p>

      {/* Stats */}
      <div className="text-muted-foreground mb-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1">
          <Users className="h-4 w-4" />
          <span>{community.memberCount}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageSquare className="h-4 w-4" />
          <span>{community.threadCount}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="border-border flex items-center gap-2 border-t pt-4">
        {community.isMember ? (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                onLeave()
              }}
              className="min-h-[44px] flex-1"
            >
              Leave
            </Button>
            <Button
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                onClick()
              }}
              className="min-h-[44px]"
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        ) : (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              onJoin()
            }}
            className="min-h-[44px] flex-1"
          >
            Join
          </Button>
        )}
      </div>
    </div>
  )
}

export default CommunityCard
