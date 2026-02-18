'use client'

import { Sidebar } from '@/components/Sidebar'
import { Topbar } from '@/components/Topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RegistrationModal } from '@/components/RegistrationModal'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabaseClient'
import { Users, Calendar, Phone, Mail, AlertTriangle } from 'lucide-react'

interface Child {
  id: string
  child_name: string
  date_of_birth: string
  parent_name: string
  parent_phone: string
  parent_email: string
  emergency_contact: string
  emergency_phone: string
  allergies: string | null
  medical_notes: string | null
  classroom: string
  enrollment_date: string
  status: string
  created_at: string
}

export default function ChildrenPage() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)
  const [children, setChildren] = useState<Child[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchChildren()
  }, [])

  const fetchChildren = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('children')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching children:', error)
        return
      }

      setChildren(data || [])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getClassroomColor = (classroom: string) => {
    const colors: Record<string, string> = {
      'infants': 'bg-blue-100 text-blue-800 border-blue-200',
      'toddlers': 'bg-green-100 text-green-800 border-green-200',
      'preschool': 'bg-purple-100 text-purple-800 border-purple-200',
      'prekindergarten': 'bg-orange-100 text-orange-800 border-orange-200',
    }
    return colors[classroom] || 'bg-gray-100 text-gray-800 border-gray-200'
  }

  const getAge = (dateOfBirth: string) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onNewRegistration={() => setIsRegistrationOpen(true)} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Children Management</h1>
                <p className="text-muted-foreground mt-1">
                  Manage all enrolled children and their information
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Total Children</p>
                <p className="text-3xl font-bold">{children.length}</p>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground">Loading children...</p>
                </CardContent>
              </Card>
            )}

            {/* Empty State */}
            {!loading && children.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Children Registered</h3>
                  <p className="text-muted-foreground mb-4">
                    Get started by registering your first child.
                  </p>
                  <button
                    onClick={() => setIsRegistrationOpen(true)}
                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
                  >
                    Register First Child
                  </button>
                </CardContent>
              </Card>
            )}

            {/* Children List */}
            {!loading && children.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {children.map((child) => (
                  <Card key={child.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{child.child_name}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            Age: {getAge(child.date_of_birth)} years old
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getClassroomColor(child.classroom)}`}>
                          {child.classroom.charAt(0).toUpperCase() + child.classroom.slice(1)}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {/* Parent Info */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">Parent:</span>
                          <span className="text-muted-foreground">{child.parent_name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{child.parent_phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground truncate">{child.parent_email}</span>
                        </div>
                      </div>

                      {/* Emergency Contact */}
                      <div className="pt-3 border-t">
                        <div className="flex items-center gap-2 text-sm">
                          <AlertTriangle className="h-4 w-4 text-orange-500" />
                          <span className="font-medium">Emergency:</span>
                          <span className="text-muted-foreground">{child.emergency_contact}</span>
                        </div>
                        <p className="text-xs text-muted-foreground ml-6">{child.emergency_phone}</p>
                      </div>

                      {/* Enrollment Date */}
                      <div className="flex items-center gap-2 text-sm pt-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          Enrolled: {new Date(child.enrollment_date).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Allergies/Medical Notes */}
                      {(child.allergies || child.medical_notes) && (
                        <div className="pt-3 border-t">
                          {child.allergies && (
                            <div className="mb-2">
                              <p className="text-xs font-semibold text-red-600">Allergies:</p>
                              <p className="text-xs text-muted-foreground">{child.allergies}</p>
                            </div>
                          )}
                          {child.medical_notes && (
                            <div>
                              <p className="text-xs font-semibold text-blue-600">Medical Notes:</p>
                              <p className="text-xs text-muted-foreground">{child.medical_notes}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      <RegistrationModal
        open={isRegistrationOpen}
        onClose={() => {
          setIsRegistrationOpen(false)
          fetchChildren() // Refresh list when modal closes
        }}
      />
    </div>
  )
}
