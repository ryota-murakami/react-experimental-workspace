import { MessageSquare, Plus } from 'lucide-react'
import type React from 'react'

import { Button } from '@/components/ui/button'

import ConversationCard from './ConversationCard'
import type { Conversation } from './types'

interface ConversationListProps {
  conversations: Conversation[]
  onSelectConversation: (conversationId: string) => void
  onCreateConversation?: () => void
}

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  onSelectConversation,
  onCreateConversation,
}) => {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground text-2xl font-bold">Messages</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Your conversations
          </p>
        </div>
        {onCreateConversation && (
          <Button
            onClick={onCreateConversation}
            size="lg"
            className="min-h-[44px]"
          >
            <Plus className="mr-2 h-5 w-5" />
            New Message
          </Button>
        )}
      </div>

      {/* Conversations */}
      {conversations.length === 0 ? (
        <div className="text-muted-foreground py-12 text-center">
          <MessageSquare className="mx-auto mb-4 h-12 w-12 opacity-50" />
          <p className="text-lg">No conversations yet</p>
          <p className="mt-2 text-sm">
            Start a conversation with your friends!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {conversations.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              conversation={conversation}
              onClick={() => onSelectConversation(conversation.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ConversationList
