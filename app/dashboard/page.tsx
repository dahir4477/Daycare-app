'use client'

import { useState } from 'react'
import { Users, UserCheck, TrendingUp, DollarSign, CheckCircle2, XCircle } from 'lucide-react'
import { Sidebar } from '@/components/Sidebar'
import { Topbar } from '@/components/Topbar'
import { StatCard } from '@/components/StatCard'
import { ChartCard } from '@/components/ChartCard'
import { AlertCard } from '@/components/AlertCard'
import { RegistrationModal } from '@/components/RegistrationModal'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '@/lib/utils'

// Mock data
const enrollmentData = [
  { month: 'Jan', children: 45 },
  { month: 'Feb', children: 52 },
  { month: 'Mar', children: 58 },
  { month: 'Apr', children: 62 },
  { month: 'May', children: 68 },
  { month: 'Jun', children: 72 },
]

const revenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 58000 },
  { month: 'Apr', revenue: 62000 },
  { month: 'May', revenue: 68000 },
  { month: 'Jun', revenue: 72000 },
]

const checkInAlerts = [
  { id: '1', type: 'success' as const, message: '18 children checked in today', timestamp: '8:30 AM' },
  { id: '2', type: 'warning' as const, message: '3 children not yet checked in', timestamp: '9:15 AM' },
]

const ratioAlerts = [
  { id: '1', type: 'success' as const, message: 'Infant room: 1:4 ratio maintained', timestamp: '9:00 AM' },
  { id: '2', type: 'success' as const, message: 'Toddler room: 1:7 ratio maintained', timestamp: '9:00 AM' },
]

const licenseAlerts = [
  { id: '1', type: 'warning' as const, message: 'Staff CPR certification expiring in 15 days', timestamp: 'Today' },
  { id: '2', type: 'warning' as const, message: 'Fire inspection due in 30 days', timestamp: 'Today' },
]

const aiChecks = [
  { id: '1', text: 'All logs complete?', status: 'success' },
  { id: '2', text: 'Any missing licenses?', status: 'warning' },
  { id: '3', text: 'Any regulatory issues?', status: 'success' },
]

const automationAlerts = [
  { id: '1', type: 'success' as const, message: 'Notified staff of missing logs', timestamp: '8:00 AM' },
  { id: '2', type: 'success' as const, message: 'Notified owner of compliance issues', timestamp: '8:05 AM' },
]

const communicationStatus = [
  { name: 'WhatsApp Cloud API', status: 'Connected', color: 'text-green-600' },
  { name: 'Email API (SendGrid)', status: 'Connected', color: 'text-green-600' },
  { name: 'SMS Notifications', status: 'Not Connected', color: 'text-gray-400' },
]

export default function DashboardPage() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onNewRegistration={() => setIsRegistrationOpen(true)} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Active Children"
                value="72"
                icon={Users}
                trend={{ value: 12, isPositive: true }}
              />
              <StatCard
                title="Staff On Duty"
                value="12"
                icon={UserCheck}
                trend={{ value: 2, isPositive: true }}
              />
              <StatCard
                title="Attendance Rate"
                value="94%"
                icon={TrendingUp}
                trend={{ value: 3, isPositive: true }}
              />
              <StatCard
                title="Monthly Revenue"
                value={formatCurrency(72000)}
                icon={DollarSign}
                trend={{ value: 15, isPositive: true }}
              />
            </div>

            {/* Alerts Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <AlertCard title="Check-ins Today" alerts={checkInAlerts} />
              <AlertCard title="Ratio Alert" alerts={ratioAlerts} />
              <AlertCard title="Expiring Licenses" alerts={licenseAlerts} />
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">AI Checks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {aiChecks.map((check) => (
                    <div key={check.id} className="flex items-center gap-3">
                      {check.status === 'success' ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                      <span className="text-sm">{check.text}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Automation Alerts */}
            <AlertCard title="Automation Alerts" alerts={automationAlerts} />

            {/* Charts */}
            <div className="grid gap-4 md:grid-cols-2">
              <ChartCard title="Enrollment Growth">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={enrollmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="children" fill="#2563EB" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Revenue Trend">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* Communication & Document Health */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Communication Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {communicationStatus.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{item.name}</span>
                      <span className={`text-sm font-semibold ${item.color}`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Document Health</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Reports Generated</span>
                    <span className="text-2xl font-bold">156</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Missing Required Forms</span>
                    <span className="text-2xl font-bold text-yellow-600">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Staff Documents Expiring</span>
                    <span className="text-2xl font-bold text-red-600">2</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>

      <RegistrationModal
        open={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
    </div>
  )
}
