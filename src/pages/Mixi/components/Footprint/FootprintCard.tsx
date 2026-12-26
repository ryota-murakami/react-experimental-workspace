import { X, Eye } from 'lucide-react'
import type React from 'react'

import type { Footprint } from './types'

interface FootprintCardProps {
  footprint: Footprint
  onDelete: () => void
  showVisitCount?: boolean
}

const FootprintCard: React.FC<FootprintCardProps> = ({
  footprint,
  onDelete,
  showVisitCount = true,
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

  return (
    <div className="bg-card border-border rounded-lg border p-4 transition-shadow hover:shadow-md">
      <div className="flex items-center gap-4">
        <img
          src={footprint.visitor.avatar}
          alt={footprint.visitor.name}
          className="h-12 w-12 flex-shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <h3 className="text-foreground font-semibold">
              {footprint.visitor.name}
            </h3>
            {showVisitCount && footprint.visitCount > 1 && (
              <span className="text-muted-foreground bg-muted rounded px-2 py-0.5 text-xs">
                {footprint.visitCount} visits
              </span>
            )}
          </div>
          <div className="text-muted-foreground flex items-center gap-2 text-sm">
            <Eye className="h-3 w-3" />
            <time>{formatTime(footprint.lastVisitAt)}</time>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="hover:bg-muted text-muted-foreground hover:text-foreground flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 transition-colors"
          title="Remove footprint"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default FootprintCard
