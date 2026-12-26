import { Image, Link as LinkIcon, Send } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

interface MessageComposerProps {
  onSend: (
    content: string,
    images?: string[],
    links?: Array<{ url: string; title: string }>,
  ) => void
  disabled?: boolean
}

const MessageComposer: React.FC<MessageComposerProps> = ({
  onSend,
  disabled,
}) => {
  const [content, setContent] = useState('')

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!content.trim() || disabled) return

    onSend(content.trim())
    setContent('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-border bg-card border-t p-4"
    >
      <div className="flex items-end gap-2">
        <div className="flex flex-shrink-0 gap-2">
          <button
            type="button"
            className="hover:bg-muted flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 transition-colors"
            title="Add image"
          >
            <Image className="text-muted-foreground h-5 w-5" />
          </button>
          <button
            type="button"
            className="hover:bg-muted flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 transition-colors"
            title="Add link"
          >
            <LinkIcon className="text-muted-foreground h-5 w-5" />
          </button>
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          rows={1}
          className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring max-h-32 min-h-[44px] flex-1 resize-none rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
        />
        <Button
          type="submit"
          disabled={!content.trim() || disabled}
          size="lg"
          className="min-h-[44px] min-w-[44px] px-4"
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>
    </form>
  )
}

export default MessageComposer
