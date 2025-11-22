import { HealthMetrics } from '@/components/dashboard/health-metrics';
import { LungHealingProgress } from '@/components/dashboard/lung-diagram';
import { AchievementsOverview } from '@/components/dashboard/achievements-overview';
import { ProgressSummary } from '@/components/dashboard/progress-summary';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse } from 'lucide-react';
import { getAchievements, getHealthMetrics, getProgressSummary } from '@/lib/data';

export default function DashboardPage() {
  const progress = getProgressSummary();
  const healthMetrics = getHealthMetrics();
  const achievements = getAchievements();

  return (
    <div className="grid gap-4 md:gap-8">
      <ProgressSummary summary={progress} />

      <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <HealthMetrics data={healthMetrics} />
        </div>
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-secondary p-3 rounded-full">
                <HeartPulse className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg font-bold">
                Lung Healing
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col items-center justify-center p-6">
            <LungHealingProgress days={progress.daysQuit} />
            <p className="text-center text-muted-foreground mt-4">
              Your lungs have been healing for{' '}
              <span className="font-bold text-foreground">{progress.daysQuit} days</span>.
              <br />
              Keep it up!
            </p>
          </CardContent>
        </Card>
      </div>
      <AchievementsOverview achievements={achievements} />
    </div>
  );
}
