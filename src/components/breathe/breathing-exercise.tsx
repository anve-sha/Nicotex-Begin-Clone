'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

const sequence = [
  { text: 'Breathe In', duration: 4000, scale: 1.5 },
  { text: 'Hold', duration: 4000, scale: 1.5 },
  { text: 'Breathe Out', duration: 6000, scale: 1 },
];

export function BreathingExercise() {
  const [step, setStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!isRunning) return;

    const currentStep = sequence[step];
    setScale(currentStep.scale);

    const timer = setTimeout(() => {
      setStep((prevStep) => (prevStep + 1) % sequence.length);
    }, currentStep.duration);

    return () => clearTimeout(timer);
  }, [step, isRunning]);

  const handleToggle = () => {
    if (!isRunning) {
      setStep(0);
      setScale(sequence[0].scale);
    }
    setIsRunning(!isRunning);
  };

  const currentText = isRunning ? sequence[step].text : 'Start';
  const currentDuration = isRunning ? sequence[step].duration / 1000 : 0;

  return (
    <Card className="mt-6 w-full max-w-2xl mx-auto overflow-hidden">
      <CardContent className="p-0 flex flex-col items-center justify-center aspect-video relative">
        <div
          className="absolute inset-0 bg-primary/10 transition-opacity duration-1000"
          style={{ opacity: isRunning ? 1 : 0.2 }}
        ></div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <div
            className="flex items-center justify-center rounded-full bg-background border-4 border-primary shadow-2xl transition-transform ease-in-out"
            style={{ 
              transform: `scale(${scale})`, 
              transitionDuration: `${currentDuration}s`, 
              width: '150px', 
              height: '150px'
            }}
          >
            <span className="text-3xl font-bold text-primary">{currentText}</span>
          </div>

          <Button onClick={handleToggle} className="mt-16" size="lg">
            {isRunning ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
            {isRunning ? 'Pause' : 'Start Exercise'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
