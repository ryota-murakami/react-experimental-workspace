import { ArrowLeft, Plus, Users, MessageSquare } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

import ThreadCard from './ThreadCard'
import ThreadCreator from './ThreadCreator'
import ThreadDetail from './ThreadDetail'
import type { Community, Thread } from './types'

interface CommunityDetailProps {
  community: Community
  threads: Thread[]
  selectedThreadId?: string
  onBack: () => void
  onCreateThread: (title: string, content: string) => void
  onSelectThread: (threadId: string) => void
  onCommentAdd: (threadId: string, content: string) => void
  onReplyAdd: (threadId: string, commentId: string, content: string) => void
}

const CommunityDetail: React.FC<CommunityDetailProps> = ({
  community,
  threads,
  selectedThreadId,
  onBack,
  onCreateThread,
  onSelectThread,
  onCommentAdd,
  onReplyAdd,
}) => {
  const [showThreadCreator, setShowThreadCreator] = useState(false)

  const selectedThread = selectedThreadId
    ? threads.find((t) => t.id === selectedThreadId)
    : null

  if (selectedThread) {
    return (
      <ThreadDetail
        thread={selectedThread}
        onBack={() => onSelectThread('')}
        onCommentAdd={(content) => onCommentAdd(selectedThread.id, content)}
        onReplyAdd={(commentId, content) =>
          onReplyAdd(selectedThread.id, commentId, content)
        }
      />
    )
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <button
          onClick={onBack}
          className="hover:bg-muted flex min-h-[44px] min-w-[44px] flex-shrink-0 items-center justify-center rounded-lg p-2 transition-colors"
        >
          <ArrowLeft className="text-muted-foreground h-5 w-5" />
        </button>
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-3">
            <div className="text-4xl">{community.icon || '👥'}</div>
            <div>
              <h2 className="text-foreground text-2xl font-bold">
                {community.name}
              </h2>
              {community.category && (
                <span className="text-muted-foreground bg-muted rounded px-2 py-1 text-xs">
                  {community.category}
                </span>
              )}
            </div>
          </div>
          <p className="text-muted-foreground mb-4">{community.description}</p>
          <div className="text-muted-foreground flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{community.memberCount} members</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              <span>{community.threadCount} threads</span>
            </div>
          </div>
        </div>
      </div>

      {/* Create Thread Button */}
      {community.isMember && (
        <div className="flex justify-end">
          <Button
            onClick={() => setShowThreadCreator(true)}
            size="lg"
            className="min-h-[44px]"
          >
            <Plus className="mr-2 h-5 w-5" />
            New Thread
          </Button>
        </div>
      )}

      {/* Thread Creator */}
      {showThreadCreator && (
        <ThreadCreator
          onCreate={(title, content) => {
            onCreateThread(title, content)
            setShowThreadCreator(false)
          }}
          onCancel={() => setShowThreadCreator(false)}
        />
      )}

      {/* Threads List */}
      {threads.length === 0 ? (
        <div className="text-muted-foreground py-12 text-center">
          <MessageSquare className="mx-auto mb-4 h-12 w-12 opacity-50" />
          <p className="text-lg">No threads yet</p>
          <p className="mt-2 text-sm">
            {community.isMember
              ? 'Start the first discussion thread!'
              : 'Join this community to start discussions'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {threads.map((thread) => (
            <ThreadCard
              key={thread.id}
              thread={thread}
              onClick={() => onSelectThread(thread.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CommunityDetail
