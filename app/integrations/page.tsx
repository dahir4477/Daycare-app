import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function IntegrationsPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Integrations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">WhatsApp Cloud API</h3>
                <p className="text-sm text-muted-foreground">Send automated messages to parents</p>
              </div>
              <span className="text-green-600 font-semibold">Connected</span>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">Email API (SendGrid)</h3>
                <p className="text-sm text-muted-foreground">Automated email notifications</p>
              </div>
              <span className="text-green-600 font-semibold">Connected</span>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">Stripe Payments</h3>
                <p className="text-sm text-muted-foreground">Process online payments</p>
              </div>
              <span className="text-gray-400 font-semibold">Not Connected</span>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">QuickBooks</h3>
                <p className="text-sm text-muted-foreground">Accounting integration</p>
              </div>
              <span className="text-gray-400 font-semibold">Not Connected</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
