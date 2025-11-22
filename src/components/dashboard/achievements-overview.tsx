'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { Achievement } from '@/lib/types';
import Link from 'next/link';
import { Award, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';


const Icon = ({ name, ...props }: { name: string } & Icons.LucideProps) => {
  const LucideIcon = (Icons as any)[name] as Icons.LucideIcon;
  if (!LucideIcon) {
    return <Icons.HelpCircle {...props} />
  }
  return <LucideIcon {...props} />;
};


export function AchievementsOverview({ achievements }: { achievements: Achievement[] }) {
  const recentAchievements = achievements.filter(a => a.unlocked).slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
             <div className="bg-secondary p-3 rounded-full">
                <Award className="h-6 w-6 text-primary" />
              </div>
            <div>
              <CardTitle className="text-lg font-bold">Recent Achievements</CardTitle>
              <CardDescription>Keep up the great work!</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/achievements">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex gap-4 md:gap-6 flex-wrap">
            {recentAchievements.map((achievement) => (
              <Tooltip key={achievement.id}>
                <TooltipTrigger asChild>
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn("rounded-full bg-secondary p-4 text-primary transition-all duration-300 hover:bg-accent hover:shadow-lg", { "opacity-60 grayscale": !achievement.unlocked })}>
                      <Icon name={achievement.icon} className="h-8 w-8" />
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-bold">{achievement.title}</p>
                  <p>{achievement.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
            {recentAchievements.length === 0 && (
                <p className="text-muted-foreground text-sm">No achievements unlocked yet. Keep going!</p>
            )}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
