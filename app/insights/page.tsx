import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function InsightsPage() {
  return (
    <PageLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Staff Activity Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              View detailed staff activity and performance logs.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Children Care History</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Timeline of care activities, milestones, and development tracking.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-green-600">94%</div>
                <p className="text-muted-foreground mt-2">Overall Compliance Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
