import { Trash2, Shield } from 'lucide-react'
import type React from 'react'

import { Button } from '@/components/ui/button'

import type { FootprintSettings } from './types'

interface FootprintSettingsProps {
  settings: FootprintSettings
  onUpdate: (settings: Partial<FootprintSettings>) => void
  onClearAll: () => void
  hasFootprints: boolean
}

const FootprintSettings: React.FC<FootprintSettingsProps> = ({
  settings,
  onUpdate,
  onClearAll,
  hasFootprints,
}) => {
  return (
    <div className="bg-card border-border space-y-6 rounded-xl border p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <Shield className="text-muted-foreground h-5 w-5" />
        <h3 className="text-foreground text-lg font-semibold">
          Privacy Settings
        </h3>
      </div>

      {/* Enable/Disable Tracking */}
      <div className="flex items-center justify-between py-2">
        <div>
          <p className="text-foreground font-medium">Track Profile Visits</p>
          <p className="text-muted-foreground mt-1 text-sm">
            Record when someone visits your profile
          </p>
        </div>
        <button
          onClick={() => onUpdate({ enabled: !settings.enabled })}
          className={`relative inline-flex h-6 min-h-[44px] w-11 min-w-[44px] items-center rounded-full transition-colors ${
            settings.enabled ? 'bg-primary' : 'bg-muted'
          }`}
          role="switch"
          aria-checked={settings.enabled}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Show Visit Count */}
      {settings.enabled && (
        <div className="flex items-center justify-between py-2">
          <label htmlFor="show-visit-count" className="flex-1 cursor-pointer">
            <p className="text-foreground font-medium">Show Visit Count</p>
            <p className="text-muted-foreground mt-1 text-sm">
              Display how many times each person has visited
            </p>
          </label>
          <button
            id="show-visit-count"
            onClick={() =>
              onUpdate({ showVisitCount: !settings.showVisitCount })
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onUpdate({ showVisitCount: !settings.showVisitCount })
              }
            }}
            className={`relative inline-flex h-6 min-h-[44px] w-11 min-w-[44px] items-center rounded-full transition-colors ${
              settings.showVisitCount ? 'bg-primary' : 'bg-muted'
            }`}
            role="switch"
            aria-checked={settings.showVisitCount}
            tabIndex={0}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.showVisitCount ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      )}

      {/* Clear All */}
      {hasFootprints && (
        <div className="border-border border-t pt-4">
          <Button
            onClick={onClearAll}
            variant="outline"
            className="text-destructive hover:text-destructive min-h-[44px] w-full"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear All Footprints
          </Button>
        </div>
      )}
    </div>
  )
}

export default FootprintSettings
