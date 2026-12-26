import { Users } from 'lucide-react'
import type React from 'react'

import FriendCard from './FriendCard'
import type { Friend } from './types'

interface FriendListProps {
  friends: Friend[]
  onRemoveFriend: (friendId: string) => void
}

const FriendList: React.FC<FriendListProps> = ({ friends, onRemoveFriend }) => {
  if (friends.length === 0) {
    return (
      <div className="text-muted-foreground py-12 text-center">
        <Users className="mx-auto mb-4 h-12 w-12 opacity-50" />
        <p className="text-lg">No friends yet</p>
        <p className="mt-2 text-sm">Start connecting with people!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-foreground text-xl font-semibold">
          My Friends ({friends.length})
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {friends.map((friend) => (
          <FriendCard
            key={friend.id}
            user={friend.user}
            friend={friend}
            onRemoveFriend={() => onRemoveFriend(friend.id)}
            showMutualFriends
          />
        ))}
      </div>
    </div>
  )
}

export default FriendList
