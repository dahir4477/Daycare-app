import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CommunicationsPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Communications</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Send messages, announcements, and updates to parents and staff.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
