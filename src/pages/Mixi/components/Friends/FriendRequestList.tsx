import { UserPlus, Inbox, Send } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import FriendCard from './FriendCard'
import type { FriendRequest } from './types'

interface FriendRequestListProps {
  requests: FriendRequest[]
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

const FriendRequestList: React.FC<FriendRequestListProps> = ({
  requests,
  onAccept,
  onReject,
  onCancel,
}) => {
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received')

  const receivedRequests = requests.filter((r) => r.to.id === 'current-user')
  const sentRequests = requests.filter((r) => r.from.id === 'current-user')

  if (requests.length === 0) {
    return (
      <div className="text-muted-foreground py-12 text-center">
        <UserPlus className="mx-auto mb-4 h-12 w-12 opacity-50" />
        <p className="text-lg">No pending requests</p>
        <p className="mt-2 text-sm">Friend requests will appear here</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="border-border flex gap-2 border-b">
        <button
          onClick={() => setActiveTab('received')}
          className={`min-h-[44px] border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'received'
              ? 'border-primary text-primary'
              : 'text-muted-foreground hover:text-foreground border-transparent'
          }`}
        >
          <Inbox className="mr-2 inline h-4 w-4" />
          Received ({receivedRequests.length})
        </button>
        <button
          onClick={() => setActiveTab('sent')}
          className={`min-h-[44px] border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'sent'
              ? 'border-primary text-primary'
              : 'text-muted-foreground hover:text-foreground border-transparent'
          }`}
        >
          <Send className="mr-2 inline h-4 w-4" />
          Sent ({sentRequests.length})
        </button>
      </div>

      {/* Requests List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {activeTab === 'received' &&
          receivedRequests.map((request) => (
            <FriendCard
              key={request.id}
              user={{ ...request.from, friendStatus: 'pending_received' }}
              onAcceptRequest={() => onAccept(request.id)}
              onRejectRequest={() => onReject(request.id)}
            />
          ))}
        {activeTab === 'sent' &&
          sentRequests.map((request) => (
            <FriendCard
              key={request.id}
              user={{ ...request.to, friendStatus: 'pending_sent' }}
              onCancelRequest={() => onCancel(request.id)}
            />
          ))}
      </div>
    </div>
  )
}

export default FriendRequestList
