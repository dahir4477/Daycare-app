import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface Alert {
  id: string
  type: 'success' | 'warning' | 'error'
  message: string
  timestamp?: string
}

interface AlertCardProps {
  title: string
  alerts: Alert[]
}

export function AlertCard({ title, alerts }: AlertCardProps) {
  const getIcon = (type: Alert['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-600" />
    }
  }

  const getBgColor = (type: Alert['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'error':
        return 'bg-red-50 border-red-200'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No alerts</p>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={cn(
                'flex items-start gap-3 rounded-lg border p-3',
                getBgColor(alert.type)
              )}
            >
              {getIcon(alert.type)}
              <div className="flex-1">
                <p className="text-sm font-medium">{alert.message}</p>
                {alert.timestamp && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {alert.timestamp}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
