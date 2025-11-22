import { BadgeCard } from '@/components/achievements/badge-card';
import { getAchievements } from '@/lib/data';
import { Progress } from '@/components/ui/progress';

export default function AchievementsPage() {
  const achievements = getAchievements();
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const progressPercentage = (unlockedCount / totalCount) * 100;

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Achievements</h1>
        <p className="text-muted-foreground">
          Celebrate your milestones! You've unlocked {unlockedCount} of {totalCount} badges.
        </p>
        <Progress value={progressPercentage} className="mt-4 max-w-md" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {achievements.map(achievement => (
          <BadgeCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </div>
  );
}
