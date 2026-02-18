'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Home,
  Users,
  ClipboardCheck,
  Utensils,
  Activity,
  Pill,
  UserCog,
  CreditCard,
  AlertTriangle,
  MessageSquare,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Zap,
  Lightbulb,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabaseClient'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Children', href: '/children', icon: Users },
  { name: 'Attendance', href: '/attendance', icon: ClipboardCheck },
  { name: 'Meals', href: '/meals', icon: Utensils },
  { name: 'Activities', href: '/activities', icon: Activity },
  { name: 'Medications', href: '/medications', icon: Pill },
  { name: 'Staff', href: '/staff', icon: UserCog },
  { name: 'Billing', href: '/billing', icon: CreditCard },
  { name: 'Incidents', href: '/incidents', icon: AlertTriangle },
  { name: 'Communications', href: '/communications', icon: MessageSquare },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Integrations', href: '/integrations', icon: Zap },
  { name: 'Insights', href: '/insights', icon: Lightbulb },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <div className="flex h-full w-64 flex-col bg-white border-r">
      <div className="flex h-16 items-center px-6 border-b">
        <h1 className="text-2xl font-bold text-primary">CareNest</h1>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>
      <div className="border-t p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}
