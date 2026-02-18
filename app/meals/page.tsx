import { PageLayout } from '@/components/PageLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function MealsPage() {
  return (
    <PageLayout>
      <Card>
        <CardHeader>
          <CardTitle>Meals & Nutrition</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Manage meal plans, dietary restrictions, and nutrition tracking.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  )
}
