import { Save, X } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

import HobbiesEditor from './HobbiesEditor'
import type { Profile } from './types'

interface ProfileEditorProps {
  profile: Profile
  onSave: (updates: Partial<Profile>) => void
  onCancel: () => void
}

const ProfileEditor: React.FC<ProfileEditorProps> = ({
  profile,
  onSave,
  onCancel,
}) => {
  const [bio, setBio] = useState(profile.bio)
  const [hobbies, setHobbies] = useState(profile.hobbies)
  const [icon, setIcon] = useState(profile.icon)

  const handleSave = (): void => {
    onSave({
      bio,
      hobbies,
      icon,
    })
  }

  const hasChanges =
    bio !== profile.bio ||
    JSON.stringify(hobbies.sort()) !== JSON.stringify(profile.hobbies.sort()) ||
    icon !== profile.icon

  return (
    <div className="bg-card border-border space-y-6 rounded-xl border p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-foreground text-lg font-semibold">Edit Profile</h3>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onCancel}
            size="sm"
            className="min-h-[36px]"
          >
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasChanges}
            size="sm"
            className="min-h-[36px]"
          >
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
        </div>
      </div>

      {/* Avatar/Icon */}
      <div>
        <label
          htmlFor="profile-icon"
          className="text-foreground mb-2 block text-sm font-medium"
        >
          Profile Icon
        </label>
        <div className="flex items-center gap-4">
          <img
            src={icon}
            alt="Profile icon"
            className="border-border h-20 w-20 rounded-full border-2 object-cover"
          />
          <div className="flex-1">
            <input
              id="profile-icon"
              type="text"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              placeholder="Icon URL"
              className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-offset-2 focus:outline-none"
            />
            <p className="text-muted-foreground mt-1 text-xs">
              Enter a URL for your profile icon
            </p>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div>
        <label
          htmlFor="bio"
          className="text-foreground mb-2 block text-sm font-medium"
        >
          Bio
        </label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => {
            if (e.target.value.length <= 500) {
              setBio(e.target.value)
            }
          }}
          rows={4}
          maxLength={500}
          className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[100px] w-full resize-none rounded-lg border px-3 py-2 focus:ring-2 focus:ring-offset-2 focus:outline-none"
          placeholder="Tell us about yourself..."
        />
        <p className="text-muted-foreground mt-1 text-xs">
          {bio.length}/500 characters
        </p>
      </div>

      {/* Hobbies */}
      <div>
        <label
          htmlFor="hobbies-editor"
          className="text-foreground mb-2 block text-sm font-medium"
        >
          Hobbies
        </label>
        <div id="hobbies-editor">
          <HobbiesEditor
            hobbies={hobbies}
            onChange={setHobbies}
            maxHobbies={10}
          />
        </div>
      </div>
    </div>
  )
}

export default ProfileEditor
