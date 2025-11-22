import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { Achievement } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Lock } from 'lucide-react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }: { name: string } & Icons.LucideProps) => {
  const LucideIcon = (Icons as any)[name] as Icons.LucideIcon;
  if (!LucideIcon) {
    return <Icons.HelpCircle {...props} />
  }
  return <LucideIcon {...props} />;
};


export function BadgeCard({ achievement }: { achievement: Achievement }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card className={cn(
            "flex flex-col items-center justify-center p-4 transition-all duration-300 hover:shadow-lg hover:border-primary/50",
            !achievement.unlocked && "bg-muted/50 filter grayscale opacity-60"
          )}>
            <CardContent className="p-0 flex-grow flex items-center justify-center">
              <div className={cn(
                "relative rounded-full p-4",
                achievement.unlocked ? "bg-accent text-primary" : "bg-muted text-muted-foreground"
              )}>
                <Icon name={achievement.icon} className="h-10 w-10" />
                {!achievement.unlocked && (
                  <Lock className="absolute bottom-1 right-1 h-4 w-4 bg-muted text-muted-foreground rounded-full p-0.5" />
                )}
              </div>
            </CardContent>
            <CardFooter className="p-0 pt-4">
              <p className="text-sm font-semibold text-center">{achievement.title}</p>
            </CardFooter>
          </Card>
        </TooltipTrigger>
        <TooltipContent>
          <p className="font-bold">{achievement.title}</p>
          <p>{achievement.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
