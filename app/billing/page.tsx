import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function BillingPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Billing & Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Manage invoices, payments, and financial records.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
