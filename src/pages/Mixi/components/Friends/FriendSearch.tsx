import { Search, UserPlus } from 'lucide-react'
import type React from 'react'
import { useState, useEffect } from 'react'

import FriendCard from './FriendCard'
import type { FriendStatus, User } from './types'

interface FriendSearchProps {
  onAddFriend: (userId: string) => void
  onCancelRequest: (userId: string) => void
  searchUsers: (
    query: string,
  ) => Promise<{ users: (User & { friendStatus: FriendStatus })[] }>
}

const FriendSearch: React.FC<FriendSearchProps> = ({
  onAddFriend,
  onCancelRequest,
  searchUsers,
}) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<
    (User & { friendStatus: FriendStatus })[]
  >([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const timeoutId = setTimeout(async () => {
      setLoading(true)
      try {
        const response = await searchUsers(query)
        setResults(response.users)
      } catch (err) {
        console.error('Search failed:', err)
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return (): void => clearTimeout(timeoutId)
  }, [query, searchUsers])

  const handleAddFriend = (userId: string): void => {
    onAddFriend(userId)
    // Remove from results after sending request
    setResults((prev) => prev.filter((u) => u.id !== userId))
  }

  const handleCancelRequest = (userId: string): void => {
    onCancelRequest(userId)
    // Update status in results
    setResults((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, friendStatus: 'none' } : u)),
    )
  }

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="text-muted-foreground absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 transform" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for people..."
          className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] w-full rounded-lg border py-3 pr-4 pl-12 focus:ring-2 focus:ring-offset-2 focus:outline-none"
        />
      </div>

      {/* Results */}
      {loading && (
        <div className="text-muted-foreground py-8 text-center">
          <p>Searching...</p>
        </div>
      )}

      {!loading && query.trim() && results.length === 0 && (
        <div className="text-muted-foreground py-8 text-center">
          <UserPlus className="mx-auto mb-4 h-12 w-12 opacity-50" />
          <p>No users found</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {results.map((user) => (
            <FriendCard
              key={user.id}
              user={user}
              onAddFriend={
                user.friendStatus === 'none'
                  ? (): void => handleAddFriend(user.id)
                  : undefined
              }
              onCancelRequest={
                user.friendStatus === 'pending_sent'
                  ? (): void => handleCancelRequest(user.id)
                  : undefined
              }
              showMutualFriends
            />
          ))}
        </div>
      )}

      {!query.trim() && (
        <div className="text-muted-foreground py-12 text-center">
          <Search className="mx-auto mb-4 h-12 w-12 opacity-50" />
          <p className="text-lg">Find Friends</p>
          <p className="mt-2 text-sm">Search for people by name or interests</p>
        </div>
      )}
    </div>
  )
}

export default FriendSearch
