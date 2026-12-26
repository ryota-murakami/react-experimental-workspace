import { Eye, Footprints } from 'lucide-react'
import type React from 'react'

import FootprintCard from './FootprintCard'
import FootprintSettingsComponent from './FootprintSettings'
import type { Footprint, FootprintSettings } from './types'

interface FootprintListProps {
  footprints: Footprint[]
  settings: FootprintSettings
  onDelete: (footprintId: string) => void
  onClearAll: () => void
  onUpdateSettings: (settings: Partial<FootprintSettings>) => void
}

const FootprintList: React.FC<FootprintListProps> = ({
  footprints,
  settings,
  onDelete,
  onClearAll,
  onUpdateSettings,
}) => {
  if (!settings.enabled) {
    return (
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <FootprintSettingsComponent
          settings={settings}
          onUpdate={onUpdateSettings}
          onClearAll={onClearAll}
          hasFootprints={footprints.length > 0}
        />
        <div className="text-muted-foreground py-12 text-center">
          <Eye className="mx-auto mb-4 h-12 w-12 opacity-50" />
          <p className="text-lg">Footprint tracking is disabled</p>
          <p className="mt-2 text-sm">
            Enable tracking to see who visits your profile
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      {/* Settings */}
      <FootprintSettingsComponent
        settings={settings}
        onUpdate={onUpdateSettings}
        onClearAll={onClearAll}
        hasFootprints={footprints.length > 0}
      />

      {/* Footprints List */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-foreground text-xl font-semibold">
            Recent Visitors ({footprints.length})
          </h2>
        </div>

        {footprints.length === 0 ? (
          <div className="text-muted-foreground py-12 text-center">
            <Footprints className="mx-auto mb-4 h-12 w-12 opacity-50" />
            <p className="text-lg">No footprints yet</p>
            <p className="mt-2 text-sm">
              Visitors will appear here when they view your profile
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {footprints.map((footprint) => (
              <FootprintCard
                key={footprint.id}
                footprint={footprint}
                onDelete={() => onDelete(footprint.id)}
                showVisitCount={settings.showVisitCount}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default FootprintList
