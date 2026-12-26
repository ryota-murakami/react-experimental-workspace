import { MessageSquare } from 'lucide-react'
import type React from 'react'

import StatusCard from './StatusCard'
import StatusCreator from './StatusCreator'
import type { StatusUpdate } from './types'

interface StatusFeedProps {
  statuses: StatusUpdate[]
  onCreate: (
    status: Omit<StatusUpdate, 'id' | 'createdAt' | 'likes' | 'liked'>,
  ) => void
  onLike: (statusId: string) => void
}

const StatusFeed: React.FC<StatusFeedProps> = ({
  statuses,
  onCreate,
  onLike,
}) => {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4">
      {/* Status Creator */}
      <StatusCreator onCreate={onCreate} />

      {/* Status Feed */}
      <div className="space-y-3">
        {statuses.map((status) => (
          <StatusCard
            key={status.id}
            status={status}
            onLike={() => onLike(status.id)}
          />
        ))}
      </div>

      {statuses.length === 0 && (
        <div className="text-muted-foreground py-12 text-center">
          <MessageSquare className="mx-auto mb-4 h-12 w-12 opacity-50" />
          <p className="text-lg">No status updates yet</p>
          <p className="mt-2 text-sm">Share what's on your mind!</p>
        </div>
      )}
    </div>
  )
}

export default StatusFeed
