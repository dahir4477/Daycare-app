import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function ActivitiesPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Daily Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Schedule and track daily activities, lessons, and playtime.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
