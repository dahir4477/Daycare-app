import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function MedicationsPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Medications Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Track medication schedules, administration, and parental consent.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
