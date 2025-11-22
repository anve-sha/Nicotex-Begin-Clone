import type { User, HealthMetricWithChart, Achievement, ProgressSummary } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const getProgressSummary = (): ProgressSummary => ({
  daysQuit: 30,
  cigarettesAvoided: 600,
  moneySaved: 45000,
});

export const getHealthMetrics = (): HealthMetricWithChart[] => {
  const generateData = (base: number, variance: number, length = 30) => {
    return Array.from({ length }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (length - i - 1));
      return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: Math.round(base + (Math.random() - 0.5) * variance * (i / length)),
      };
    });
  };

  return [
    {
      name: "Heart Rate",
      value: "70 bpm",
      change: "-15 bpm",
      description: "Returned to normal",
      data: generateData(85, 20),
    },
    {
      name: "Lung Capacity",
      value: "85%",
      change: "+10%",
      description: "Improved breathing",
      data: generateData(75, 10),
    },
    {
      name: "Money Saved (INR)",
      value: "INR 45,000",
      change: "+INR 45k",
      description: "Since quitting",
      data: Array.from({length: 30}, (_,i) => ({
        date: new Date(Date.now() - (29-i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: (i + 1) * 1500
      }))
    },
    {
      name: "Cigarettes Avoided",
      value: "600",
      change: "+600",
      description: "Not smoked",
      data: Array.from({length: 30}, (_,i) => ({
        date: new Date(Date.now() - (29-i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: (i + 1) * 20
      }))
    }
  ];
};

export const getAchievements = (): Achievement[] => [
  { id: '1', title: '24 Hours', description: 'You made it through the first day!', unlocked: true, icon: 'Clock' },
  { id: '2', title: 'Week 1', description: 'Survived the first week smoke-free.', unlocked: true, icon: 'Award' },
  { id: '3', title: 'Money Saver', description: 'Saved your first 10,000 INR.', unlocked: true, icon: 'IndianRupee' },
  { id: '4', title: 'Month 1', description: 'One month down, amazing work!', unlocked: true, icon: 'Star' },
  { id: '5', title: 'Health Milestone', description: 'Risk of heart attack has dropped.', unlocked: false, icon: 'Heart' },
  { id: '6', title: 'Lung Recovery', description: 'Cilia in your lungs are regrowing.', unlocked: false, icon: 'Lung' },
  { id: '7', title: 'Community Helper', description: 'Connected with 5 other users.', unlocked: false, icon: 'Users' },
  { id: '8', title: '1000 Cigarettes', description: 'Avoided smoking 1000 cigarettes.', unlocked: false, icon: 'BarChart' },
  { id: '9', title: '90 Days', description: 'Three months of freedom!', unlocked: false, icon: 'Shield' },
  { id: '10', title: 'First Challenge', description: 'Completed a weekly challenge.', unlocked: true, icon: 'CheckCircle' },
  { id: '11', title: 'Year 1', description: 'A full year without smoking!', unlocked: false, icon: 'TrendingUp' },
];

export const getUsers = (): User[] => {
  const userImages = PlaceHolderImages;
  return [
    { id: '1', name: 'Alex Johnson', avatarUrl: userImages[0]?.imageUrl || '', imageHint: userImages[0]?.imageHint || '', quitDate: '2024-05-15', bio: 'In this for the long haul. Let\'s support each other!' },
    { id: '2', name: 'Maria Garcia', avatarUrl: userImages[1]?.imageUrl || '', imageHint: userImages[1]?.imageHint || '', quitDate: '2024-06-01', bio: 'Quitting for my family. Every day is a win.' },
    { id: '3', name: 'Chen Wei', avatarUrl: userImages[2]?.imageUrl || '', imageHint: userImages[2]?.imageHint || '', quitDate: '2024-04-20', bio: 'Running has replaced smoking for me. Feeling great!' },
    { id: '4', name: 'Fatima Al-Sayed', avatarUrl: userImages[3]?.imageUrl || '', imageHint: userImages[3]?.imageHint || '', quitDate: '2024-06-10', bio: 'The cravings are tough but we are tougher. Stay strong!' },
    { id: '5', name: 'David Smith', avatarUrl: userImages[4]?.imageUrl || '', imageHint: userImages[4]?.imageHint || '', quitDate: '2023-12-25', bio: 'Over 6 months smoke-free. If I can do it, you can too!' },
    { id: '6', name: 'Yuki Tanaka', avatarUrl: userImages[5]?.imageUrl || '', imageHint: userImages[5]?.imageHint || '', quitDate: '2024-06-05', bio: 'Just started my journey. Looking for tips and encouragement.' },
  ];
};
