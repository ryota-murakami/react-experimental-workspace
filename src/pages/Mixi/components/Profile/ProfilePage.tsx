import { User } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import FootprintList from '../Footprint/FootprintList'
import type { Footprint, FootprintSettings } from '../Footprint/types'

import ProfileDisplay from './ProfileDisplay'
import ProfileEditor from './ProfileEditor'
import type { Profile } from './types'

interface ProfilePageProps {
  profile: Profile
  onUpdateProfile: (updates: Partial<Profile>) => void
  footprints: Footprint[]
  footprintSettings: FootprintSettings
  onDeleteFootprint: (footprintId: string) => void
  onClearFootprints: () => void
  onUpdateFootprintSettings: (settings: Partial<FootprintSettings>) => void
}

const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  onUpdateProfile,
  footprints,
  footprintSettings,
  onDeleteFootprint,
  onClearFootprints,
  onUpdateFootprintSettings,
}) => {
  const [isEditing, setIsEditing] = useState(false)

  const handleSave = (updates: Partial<Profile>): void => {
    onUpdateProfile(updates)
    setIsEditing(false)
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      {/* Profile Section */}
      {isEditing ? (
        <ProfileEditor
          profile={profile}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <ProfileDisplay profile={profile} onEdit={() => setIsEditing(true)} />
      )}

      {/* Footprints Section */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <User className="text-muted-foreground h-5 w-5" />
          <h3 className="text-foreground text-xl font-semibold">Footprints</h3>
        </div>
        <FootprintList
          footprints={footprints}
          settings={footprintSettings}
          onDelete={onDeleteFootprint}
          onClearAll={onClearFootprints}
          onUpdateSettings={onUpdateFootprintSettings}
        />
      </div>
    </div>
  )
}

export default ProfilePage
