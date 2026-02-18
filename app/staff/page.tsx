import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function StaffPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Staff Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Manage staff schedules, certifications, and performance tracking.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
