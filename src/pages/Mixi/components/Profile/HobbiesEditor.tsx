import { Plus, X } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

interface HobbiesEditorProps {
  hobbies: string[]
  onChange: (hobbies: string[]) => void
  maxHobbies?: number
}

const HobbiesEditor: React.FC<HobbiesEditorProps> = ({
  hobbies,
  onChange,
  maxHobbies = 10,
}) => {
  const [inputValue, setInputValue] = useState('')

  const handleAdd = (): void => {
    const trimmed = inputValue.trim()
    if (
      trimmed &&
      !hobbies.includes(trimmed) &&
      hobbies.length < maxHobbies &&
      trimmed.length <= 30
    ) {
      onChange([...hobbies, trimmed])
      setInputValue('')
    }
  }

  const handleRemove = (hobby: string): void => {
    onChange(hobbies.filter((h) => h !== hobby))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {hobbies.map((hobby) => (
          <span
            key={hobby}
            className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium"
          >
            {hobby}
            <button
              onClick={() => handleRemove(hobby)}
              className="hover:bg-primary/20 flex min-h-[20px] min-w-[20px] items-center justify-center rounded-full p-0.5 transition-colors"
              aria-label={`Remove ${hobby}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
      {hobbies.length < maxHobbies && (
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a hobby..."
            maxLength={30}
            className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring min-h-[44px] flex-1 rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-offset-2 focus:outline-none"
          />
          <Button
            type="button"
            onClick={handleAdd}
            disabled={!inputValue.trim() || hobbies.length >= maxHobbies}
            size="lg"
            className="min-h-[44px] min-w-[44px] px-4"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      )}
      {hobbies.length >= maxHobbies && (
        <p className="text-muted-foreground text-xs">
          Maximum {maxHobbies} hobbies reached
        </p>
      )}
    </div>
  )
}

export default HobbiesEditor
