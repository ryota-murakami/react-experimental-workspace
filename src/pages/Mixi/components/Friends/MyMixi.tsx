import { Users, UserPlus, Inbox } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import FriendList from './FriendList'
import FriendRequestList from './FriendRequestList'
import FriendSearch from './FriendSearch'
import type { Friend, FriendRequest, FriendStatus, User } from './types'

interface MyMixiProps {
  friends: Friend[]
  friendRequests: FriendRequest[]
  onRemoveFriend: (friendId: string) => void
  onAcceptRequest: (requestId: string) => void
  onRejectRequest: (requestId: string) => void
  onCancelRequest: (requestId: string) => void
  onAddFriend: (userId: string) => void
  searchUsers: (
    query: string,
  ) => Promise<{ users: (User & { friendStatus: FriendStatus })[] }>
}

type Tab = 'friends' | 'requests' | 'search'

const MyMixi: React.FC<MyMixiProps> = ({
  friends,
  friendRequests,
  onRemoveFriend,
  onAcceptRequest,
  onRejectRequest,
  onCancelRequest,
  onAddFriend,
  searchUsers,
}) => {
  const [activeTab, setActiveTab] = useState<Tab>('friends')

  const tabs: Array<{
    id: Tab
    label: string
    icon: React.ReactNode
    count?: number
  }> = [
    {
      id: 'friends',
      label: 'Friends',
      icon: <Users className="h-5 w-5" />,
      count: friends.length,
    },
    {
      id: 'requests',
      label: 'Requests',
      icon: <Inbox className="h-5 w-5" />,
      count: friendRequests.length,
    },
    {
      id: 'search',
      label: 'Find Friends',
      icon: <UserPlus className="h-5 w-5" />,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-foreground text-2xl font-bold">MyMixi</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Manage your friends and connections
        </p>
      </div>

      {/* Tabs */}
      <div className="border-border border-b">
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-[44px] items-center gap-2 border-b-2 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:border-muted border-transparent'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'friends' && (
          <FriendList friends={friends} onRemoveFriend={onRemoveFriend} />
        )}
        {activeTab === 'requests' && (
          <FriendRequestList
            requests={friendRequests}
            onAccept={onAcceptRequest}
            onReject={onRejectRequest}
            onCancel={onCancelRequest}
          />
        )}
        {activeTab === 'search' && (
          <FriendSearch
            onAddFriend={onAddFriend}
            onCancelRequest={onCancelRequest}
            searchUsers={searchUsers}
          />
        )}
      </div>
    </div>
  )
}

export default MyMixi
