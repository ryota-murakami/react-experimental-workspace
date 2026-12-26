import { X } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

import type { Community } from './types'

interface CommunityCreatorProps {
  onCreate: (
    data: Omit<
      Community,
      'id' | 'createdAt' | 'memberCount' | 'threadCount' | 'isMember'
    >,
  ) => void
  onCancel: () => void
}

const CommunityCreator: React.FC<CommunityCreatorProps> = ({
  onCreate,
  onCancel,
}) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [icon, setIcon] = useState('')
  const [category, setCategory] = useState('')

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!name.trim() || !description.trim()) return

    onCreate({
      name: name.trim(),
      description: description.trim(),
      icon: icon.trim() || undefined,
      category: category.trim() || undefined,
      createdBy: {
        id: 'current-user',
        name: 'You',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
      },
    })

    setName('')
    setDescription('')
    setIcon('')
    setCategory('')
  }

  return (
    <div className="bg-card border-border rounded-xl border p-6 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-foreground text-xl font-semibold">
          Create Community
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
            htmlFor="community-name"
            className="text-foreground mb-2 block text-sm font-medium"
          >
            Name *
          </label>
          <input
            id="community-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Community name"
            className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="community-description"
            className="text-foreground mb-2 block text-sm font-medium"
          >
            Description *
          </label>
          <textarea
            id="community-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this community about?"
            rows={4}
            className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring w-full resize-none rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="community-icon"
              className="text-foreground mb-2 block text-sm font-medium"
            >
              Icon (emoji)
            </label>
            <input
              id="community-icon"
              type="text"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              placeholder="📚"
              maxLength={2}
              className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] w-full rounded-lg border px-4 py-2 text-center text-2xl focus:ring-2 focus:ring-offset-2 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="community-category"
              className="text-foreground mb-2 block text-sm font-medium"
            >
              Category
            </label>
            <input
              id="community-category"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Books, Photography"
              className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
            />
          </div>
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
            disabled={!name.trim() || !description.trim()}
            className="min-h-[44px] flex-1"
          >
            Create
          </Button>
        </div>
      </form>
    </div>
  )
}

export default CommunityCreator
