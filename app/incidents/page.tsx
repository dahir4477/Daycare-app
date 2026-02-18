import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function IncidentsPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Incident Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Document and track incidents, accidents, and safety reports.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
