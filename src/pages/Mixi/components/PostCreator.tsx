import { Image, Link as LinkIcon, Lock, Users, Globe } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { Post } from './DiaryFeed'

type Visibility = 'public' | 'friends' | 'specific'

interface PostCreatorProps {
  onCreate: (
    post: Omit<Post, 'id' | 'createdAt' | 'likes' | 'liked' | 'comments'>,
  ) => void
}

const PostCreator: React.FC<PostCreatorProps> = ({ onCreate }) => {
  const [content, setContent] = useState('')
  const [visibility, setVisibility] = useState<Visibility>('public')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!content.trim()) return

    onCreate({
      author: {
        id: 'current-user',
        name: 'You',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
      },
      content: content.trim(),
      visibility,
    })

    setContent('')
    setIsExpanded(false)
  }

  const visibilityOptions: Array<{
    value: Visibility
    label: string
    icon: React.ReactNode
  }> = [
    { value: 'public', label: 'Public', icon: <Globe className="h-4 w-4" /> },
    { value: 'friends', label: 'Friends', icon: <Users className="h-4 w-4" /> },
    {
      value: 'specific',
      label: 'Specific',
      icon: <Lock className="h-4 w-4" />,
    },
  ]

  return (
    <div className="bg-card border-border rounded-xl border p-6 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Textarea */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          placeholder="What's on your mind?"
          className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[100px] w-full resize-none rounded-lg border p-4 text-base leading-relaxed focus:ring-2 focus:ring-offset-2 focus:outline-none"
          rows={isExpanded ? 4 : 3}
        />

        {/* Visibility Selector */}
        {isExpanded && (
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">Visibility:</span>
            <div className="flex gap-2">
              {visibilityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setVisibility(option.value)}
                  className={cn(
                    'flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                    visibility === option.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80',
                  )}
                >
                  {option.icon}
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {isExpanded && (
          <div className="border-border flex items-center justify-between border-t pt-2">
            <div className="flex gap-2">
              <button
                type="button"
                className="hover:bg-muted flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-3 transition-colors"
                title="Add image"
              >
                <Image className="text-muted-foreground h-5 w-5" />
              </button>
              <button
                type="button"
                className="hover:bg-muted flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-3 transition-colors"
                title="Add link"
              >
                <LinkIcon className="text-muted-foreground h-5 w-5" />
              </button>
            </div>
            <Button
              type="submit"
              disabled={!content.trim()}
              size="lg"
              className="min-h-[44px] px-6"
            >
              Post
            </Button>
          </div>
        )}
      </form>
    </div>
  )
}

export default PostCreator
