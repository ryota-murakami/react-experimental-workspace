import { ArrowLeft } from 'lucide-react'
import type React from 'react'
import { useEffect, useRef } from 'react'

import MessageBubble from './MessageBubble'
import MessageComposer from './MessageComposer'
import type { Message } from './types'

interface ConversationThreadProps {
  participant: {
    id: string
    name: string
    avatar: string
  }
  messages: Message[]
  onBack: () => void
  onSendMessage: (
    content: string,
    images?: string[],
    links?: Array<{ url: string; title: string }>,
  ) => void
  currentUserId: string
}

const ConversationThread: React.FC<ConversationThreadProps> = ({
  participant,
  messages,
  onBack,
  onSendMessage,
  currentUserId,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="bg-card border-border flex h-[calc(100vh-300px)] max-h-[600px] flex-col overflow-hidden rounded-xl border shadow-sm">
      {/* Header */}
      <div className="border-border flex flex-shrink-0 items-center gap-4 border-b p-4">
        <button
          onClick={onBack}
          className="hover:bg-muted flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 transition-colors"
        >
          <ArrowLeft className="text-muted-foreground h-5 w-5" />
        </button>
        <img
          src={participant.avatar}
          alt={participant.name}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="text-foreground font-semibold">{participant.name}</h3>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="text-muted-foreground flex h-full items-center justify-center">
            <div className="text-center">
              <p className="text-lg">No messages yet</p>
              <p className="mt-2 text-sm">Start the conversation!</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                isOwn={message.sender.id === currentUserId}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Composer */}
      <MessageComposer onSend={onSendMessage} />
    </div>
  )
}

export default ConversationThread
