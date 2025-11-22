'use client';

import React from 'react';

type LungHealingProgressProps = {
  days: number;
};

// This determines how many days it takes to reach full 'healing' in the visualization
const MAX_DAYS_FOR_VISUALIZATION = 365;

export const LungHealingProgress = ({ days }: LungHealingProgressProps) => {
  const healPercentage = Math.min(100, (days / MAX_DAYS_FOR_VISUALIZATION) * 100);

  const conicGradient = `conic-gradient(
    hsl(var(--chart-2)) ${healPercentage}%,
    hsl(var(--muted)) ${healPercentage}%
  )`;

  return (
    <div 
      className="relative w-40 h-40 rounded-full flex items-center justify-center"
      style={{ background: conicGradient }}
      data-ai-hint="circular progress"
    >
      <div className="absolute w-[85%] h-[85%] bg-background rounded-full flex items-center justify-center text-center">
        <div>
           <div className="text-3xl font-bold text-primary">{Math.round(healPercentage)}%</div>
           <div className="text-xs text-muted-foreground">Healed</div>
        </div>
      </div>
    </div>
  );
};
