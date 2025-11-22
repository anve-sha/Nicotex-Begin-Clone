import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BreathingExercise } from '@/components/breathe/breathing-exercise';
import { BreathingGame } from '@/components/breathe/breathing-game';
import { Wind, Gamepad2 } from 'lucide-react';

export default function BreathePage() {
  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-2">Breathe & Relax</h1>
      <p className="text-muted-foreground mb-8">
        Use these tools to calm your mind and fight cravings.
      </p>

      <Tabs defaultValue="exercise" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="exercise">
            <Wind className="mr-2 h-4 w-4" />
            Guided Exercise
          </TabsTrigger>
          <TabsTrigger value="game">
            <Gamepad2 className="mr-2 h-4 w-4" />
            Breathe & Break Game
          </TabsTrigger>
        </TabsList>
        <TabsContent value="exercise">
          <BreathingExercise />
        </TabsContent>
        <TabsContent value="game">
          <BreathingGame />
        </TabsContent>
      </Tabs>
    </div>
  );
}
