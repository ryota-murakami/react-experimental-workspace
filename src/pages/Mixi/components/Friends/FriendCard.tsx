import { UserPlus, UserCheck, UserX, X, Users } from 'lucide-react'
import type React from 'react'

import { Button } from '@/components/ui/button'

import type { Friend, FriendStatus, User } from './types'

interface FriendCardProps {
  user: User & { friendStatus?: FriendStatus }
  friend?: Friend
  onAddFriend?: () => void
  onAcceptRequest?: () => void
  onRejectRequest?: () => void
  onCancelRequest?: () => void
  onRemoveFriend?: () => void
  showMutualFriends?: boolean
}

const FriendCard: React.FC<FriendCardProps> = ({
  user,
  friend,
  onAddFriend,
  onAcceptRequest,
  onRejectRequest,
  onCancelRequest,
  onRemoveFriend,
  showMutualFriends = false,
}) => {
  const friendStatus = user.friendStatus || (friend ? 'friends' : 'none')

  return (
    <div className="bg-card border-border rounded-xl border p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start gap-4">
        <img
          src={user.avatar}
          alt={user.name}
          className="h-16 w-16 flex-shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-foreground mb-1 font-semibold">{user.name}</h3>
          {user.bio && (
            <p className="text-muted-foreground mb-2 line-clamp-2 text-sm">
              {user.bio}
            </p>
          )}
          {showMutualFriends &&
            user.mutualFriends !== undefined &&
            user.mutualFriends > 0 && (
              <div className="text-muted-foreground mb-2 flex items-center gap-1 text-xs">
                <Users className="h-3 w-3" />
                <span>{user.mutualFriends} mutual friends</span>
              </div>
            )}
          {friend && (
            <p className="text-muted-foreground text-xs">
              Friends since {new Date(friend.since).toLocaleDateString()}
            </p>
          )}

          {/* Actions */}
          <div className="mt-3 flex gap-2">
            {friendStatus === 'none' && onAddFriend && (
              <Button
                onClick={onAddFriend}
                size="sm"
                className="min-h-[44px] flex-1"
              >
                <UserPlus className="mr-2 h-4 w-4" />
                Add Friend
              </Button>
            )}
            {friendStatus === 'pending_sent' && onCancelRequest && (
              <Button
                onClick={onCancelRequest}
                variant="outline"
                size="sm"
                className="min-h-[44px] flex-1"
              >
                <X className="mr-2 h-4 w-4" />
                Cancel Request
              </Button>
            )}
            {friendStatus === 'pending_received' && (
              <>
                {onAcceptRequest && (
                  <Button
                    onClick={onAcceptRequest}
                    size="sm"
                    className="min-h-[44px] flex-1"
                  >
                    <UserCheck className="mr-2 h-4 w-4" />
                    Accept
                  </Button>
                )}
                {onRejectRequest && (
                  <Button
                    onClick={onRejectRequest}
                    variant="outline"
                    size="sm"
                    className="min-h-[44px]"
                  >
                    <UserX className="h-4 w-4" />
                  </Button>
                )}
              </>
            )}
            {friendStatus === 'friends' && onRemoveFriend && (
              <Button
                onClick={onRemoveFriend}
                variant="outline"
                size="sm"
                className="min-h-[44px] flex-1"
              >
                <UserX className="mr-2 h-4 w-4" />
                Remove Friend
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FriendCard
