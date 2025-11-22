import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProgressSummary as ProgressSummaryType } from '@/lib/types';
import { IndianRupee, CigaretteOff, CalendarDays } from 'lucide-react';

const summaryItems = [
    {
        title: "Days Quit",
        icon: CalendarDays,
        key: "daysQuit" as keyof ProgressSummaryType,
        unit: " days"
    },
    {
        title: "Cigarettes Avoided",
        icon: CigaretteOff,
        key: "cigarettesAvoided" as keyof ProgressSummaryType,
        unit: ""
    },
    {
        title: "Money Saved",
        icon: IndianRupee,
        key: "moneySaved" as keyof ProgressSummaryType,
        unit: " INR"
    },
]

export function ProgressSummary({ summary }: { summary: ProgressSummaryType }) {
  return (
    <Card className="bg-primary/5 text-foreground">
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-4 md:gap-8 text-center">
        {summaryItems.map((item) => {
            const Icon = item.icon;
            const value = summary[item.key];
            return (
                <div key={item.title} className="flex flex-col items-center gap-2">
                    <div className="p-3 bg-secondary rounded-full">
                        <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold">
                            {item.key === 'moneySaved' ? value.toLocaleString('en-IN') : value}
                        </p>
                        <p className="text-sm text-muted-foreground">{item.title}</p>
                    </div>
                </div>
            )
        })}
      </CardContent>
    </Card>
  );
}
