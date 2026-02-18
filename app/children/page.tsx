'use client'

import { Sidebar } from '@/components/Sidebar'
import { Topbar } from '@/components/Topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RegistrationModal } from '@/components/RegistrationModal'
import { useState } from 'react'

export default function ChildrenPage() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onNewRegistration={() => setIsRegistrationOpen(true)} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <Card>
            <CardHeader>
              <CardTitle>Children Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Manage all enrolled children, their profiles, and information.
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
      <RegistrationModal
        open={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
    </div>
  )
}
