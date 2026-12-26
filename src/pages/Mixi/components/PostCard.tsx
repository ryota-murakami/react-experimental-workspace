import { Heart, MessageCircle, MoreVertical, Share2 } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import CommentThread from './CommentThread'
import type { Post } from './DiaryFeed'

interface PostCardProps {
  post: Post
  onLike: () => void
  onCommentAdd: (content: string) => void
  onReplyAdd: (commentId: string, content: string) => void
}

const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onCommentAdd,
  onReplyAdd,
}) => {
  const [showComments, setShowComments] = useState(false)
  const [commentInput, setCommentInput] = useState('')

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const handleCommentSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (!commentInput.trim()) return
    onCommentAdd(commentInput.trim())
    setCommentInput('')
    setShowComments(true)
  }

  return (
    <article className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start gap-4">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-foreground font-semibold">
                {post.author.name}
              </h3>
              <span className="text-muted-foreground text-xs">·</span>
              <time className="text-muted-foreground text-sm">
                {formatTime(post.createdAt)}
              </time>
            </div>
            {post.visibility !== 'public' && (
              <div className="mt-1">
                <span className="text-muted-foreground text-xs capitalize">
                  {post.visibility === 'friends'
                    ? 'Friends only'
                    : 'Limited visibility'}
                </span>
              </div>
            )}
          </div>
          <button
            className="hover:bg-muted flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 transition-colors"
            title="More options"
          >
            <MoreVertical className="text-muted-foreground h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-4">
        <p className="text-foreground leading-relaxed whitespace-pre-wrap">
          {post.content}
        </p>

        {/* Images */}
        {post.images && post.images.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2 overflow-hidden rounded-lg">
            {post.images.map((image, idx) => (
              <img
                key={idx}
                src={image}
                alt={`Post ${idx + 1}`}
                className="h-48 w-full object-cover"
              />
            ))}
          </div>
        )}

        {/* Links */}
        {post.links && post.links.length > 0 && (
          <div className="mt-4 space-y-2">
            {post.links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border hover:bg-muted block rounded-lg border p-4 transition-colors"
              >
                <p className="text-foreground font-medium">{link.title}</p>
                <p className="text-muted-foreground mt-1 truncate text-sm">
                  {link.url}
                </p>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="border-border border-t px-6 py-4">
        <div className="flex items-center gap-6">
          <button
            onClick={onLike}
            className={cn(
              'flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 transition-colors',
              post.liked
                ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20'
                : 'text-muted-foreground hover:bg-muted',
            )}
          >
            <Heart className={cn('h-5 w-5', post.liked && 'fill-current')} />
            <span className="text-sm font-medium">{post.likes}</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="text-muted-foreground hover:bg-muted flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm font-medium">{post.comments.length}</span>
          </button>

          <button
            className="text-muted-foreground hover:bg-muted flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 transition-colors"
            title="Share"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Comment Input */}
        {showComments && (
          <div className="border-border mt-4 border-t pt-4">
            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Write a comment..."
                className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] flex-1 rounded-lg border px-4 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
              />
              <Button
                type="submit"
                disabled={!commentInput.trim()}
                size="lg"
                className="min-h-[44px]"
              >
                Post
              </Button>
            </form>

            {/* Comments */}
            {post.comments.length > 0 && (
              <div className="mt-4 space-y-4">
                {post.comments.map((comment) => (
                  <CommentThread
                    key={comment.id}
                    comment={comment}
                    onReply={(content) => onReplyAdd(comment.id, content)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default PostCard
