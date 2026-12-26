import { X } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

interface ThreadCreatorProps {
  onCreate: (title: string, content: string) => void
  onCancel: () => void
}

const ThreadCreator: React.FC<ThreadCreatorProps> = ({
  onCreate,
  onCancel,
}) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    onCreate(title.trim(), content.trim())
    setTitle('')
    setContent('')
  }

  return (
    <div className="bg-card border-border rounded-xl border p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-foreground text-lg font-semibold">
          New Discussion Thread
        </h3>
        <button
          onClick={onCancel}
          className="hover:bg-muted flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 transition-colors"
        >
          <X className="text-muted-foreground h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="thread-title"
            className="text-foreground mb-2 block text-sm font-medium"
          >
            Title *
          </label>
          <input
            id="thread-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Thread title"
            className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="thread-content"
            className="text-foreground mb-2 block text-sm font-medium"
          >
            Content *
          </label>
          <textarea
            id="thread-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start the discussion..."
            rows={6}
            className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring w-full resize-none rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
            required
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="min-h-[44px] flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={!title.trim() || !content.trim()}
            className="min-h-[44px] flex-1"
          >
            Create Thread
          </Button>
        </div>
      </form>
    </div>
  )
}

export default ThreadCreator
