import { Edit, User } from 'lucide-react'
import type React from 'react'

import { Button } from '@/components/ui/button'

import type { Profile } from './types'

interface ProfileDisplayProps {
  profile: Profile
  onEdit: () => void
}

const ProfileDisplay: React.FC<ProfileDisplayProps> = ({ profile, onEdit }) => {
  return (
    <div className="bg-card border-border rounded-xl border p-6 shadow-sm">
      <div className="flex items-start gap-6">
        <img
          src={profile.icon}
          alt={profile.name}
          className="border-border h-24 w-24 flex-shrink-0 rounded-full border-2 object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h2 className="text-foreground mb-2 text-2xl font-bold">
                {profile.name}
              </h2>
              {profile.bio && (
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {profile.bio}
                </p>
              )}
            </div>
            <Button
              onClick={onEdit}
              variant="outline"
              size="sm"
              className="min-h-[36px] flex-shrink-0"
            >
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </div>

          {profile.hobbies && profile.hobbies.length > 0 && (
            <div className="border-border mt-4 border-t pt-4">
              <div className="mb-3 flex items-center gap-2">
                <User className="text-muted-foreground h-4 w-4" />
                <h3 className="text-foreground text-sm font-medium">Hobbies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.hobbies.map((hobby) => (
                  <span
                    key={hobby}
                    className="bg-primary/10 text-primary rounded-full px-3 py-1.5 text-sm font-medium"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfileDisplay
