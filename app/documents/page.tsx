import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function DocumentsPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Documents & Files</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Store and manage important documents, forms, and files.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
