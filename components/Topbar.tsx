'use client'

import { Bell, Search, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface TopbarProps {
  onNewRegistration: () => void
}

export function Topbar({ onNewRegistration }: TopbarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-white px-6">
      <div className="flex-1">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search children..."
            className="pl-10"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button
          onClick={onNewRegistration}
          className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-bold px-6"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Registration
        </Button>
        <button className="relative rounded-lg p-2 hover:bg-gray-100">
          <Bell className="h-5 w-5 text-gray-700" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-3 rounded-lg border px-3 py-2">
          <div className="text-right">
            <p className="text-sm font-medium">Little Stars Daycare</p>
            <p className="text-xs text-muted-foreground">Director</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
            LS
          </div>
        </div>
      </div>
    </header>
  )
}
