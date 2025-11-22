'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Award, HeartPulse, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const GAME_DURATION = 60; // 60 seconds
const CYCLE_DURATION = 8000; // 8 seconds per cycle (3 in, 1 hold, 4 out)
const TAP_WINDOW = 500; // 500ms window to tap

export function BreathingGame() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'wait'>('wait');
  const [showTap, setShowTap] = useState(false);
  const [feedback, setFeedback] = useState<'hit' | 'miss' | null>(null);

  const showFeedback = (type: 'hit' | 'miss') => {
    setFeedback(type);
    setTimeout(() => setFeedback(null), 300);
  };
  
  const handleTap = useCallback(() => {
    if (showTap) {
      setScore(s => s + 100);
      setShowTap(false);
      showFeedback('hit');
    }
  }, [showTap]);
  
  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameTimer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setGameState('finished');
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const cycleInterval = setInterval(() => {
      setPhase('inhale');
      setShowTap(true);
      setTimeout(() => setPhase('hold'), 3000);
      setTimeout(() => setPhase('exhale'), 4000);
      setTimeout(() => setPhase('wait'), 8000);
    }, CYCLE_DURATION);

    return () => {
      clearInterval(gameTimer);
      clearInterval(cycleInterval);
    };
  }, [gameState]);

  useEffect(() => {
    const keyHandler = (e: KeyboardEvent) => {
        if (e.code === 'Space' && gameState === 'playing') {
            e.preventDefault();
            handleTap();
        }
    };
    window.addEventListener('keydown', keyHandler);
    return () => window.removeEventListener('keydown', keyHandler);
  }, [gameState, handleTap]);

  const startGame = () => {
    setGameState('playing');
    setTimeLeft(GAME_DURATION);
    setScore(0);
    setPhase('wait');
  };
  
  const getScale = () => {
    if (phase === 'inhale') return 1.2;
    if (phase === 'hold') return 1.2;
    return 1;
  };

  const getTransitionDuration = () => {
    if (phase === 'inhale') return '3s';
    if (phase === 'exhale') return '4s';
    return '0.5s';
  }

  const renderGameState = () => {
    switch (gameState) {
      case 'finished':
        return (
          <div className="text-center">
            <Award className="h-16 w-16 mx-auto text-primary mb-4" />
            <h2 className="text-3xl font-bold mb-2">Game Over!</h2>
            <p className="text-xl text-muted-foreground mb-4">Your Score: <span className="font-bold text-foreground">{score}</span></p>
            <Button onClick={startGame}>Play Again</Button>
          </div>
        );
      case 'playing':
        return (
          <div className="flex flex-col items-center justify-center h-full w-full">
            <div className="absolute top-4 left-4 text-lg font-bold">Score: {score}</div>
            <div className="absolute top-4 right-4 text-lg font-bold">Time: {timeLeft}s</div>
            <div
              className={cn(
                "relative flex items-center justify-center rounded-full border-4 border-primary transition-transform ease-in-out",
                 "w-36 h-36 md:w-48 md:h-48",
                 feedback === 'hit' && 'border-green-500',
                 feedback === 'miss' && 'border-red-500',
                 )}
              style={{ transform: `scale(${getScale()})`, transition: `transform ${getTransitionDuration()} ease-in-out, border-color 0.2s` }}
              onClick={handleTap}
            >
              <div className="text-2xl font-bold text-primary capitalize">{phase}</div>
              {showTap && <Sparkles className="absolute h-8 w-8 text-yellow-400 animate-ping" />}
            </div>
            <p className="mt-8 text-muted-foreground text-center">Tap or press Space when you see the sparkle!</p>
            <Progress value={(timeLeft / GAME_DURATION) * 100} className="w-full max-w-sm absolute bottom-8" />
          </div>
        );
      case 'idle':
      default:
        return (
          <div className="text-center">
            <HeartPulse className="h-16 w-16 mx-auto text-primary mb-4" />
            <h2 className="text-3xl font-bold mb-2">Breathe & Break</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">A 60-second rhythm game to help you ride out a craving. Tap the circle in sync with the rhythm.</p>
            <Button onClick={startGame} size="lg">Start Game</Button>
          </div>
        );
    }
  };

  return (
    <Card className="mt-6 w-full max-w-2xl mx-auto">
      <CardContent className="p-6 flex flex-col items-center justify-center aspect-video relative">
        {renderGameState()}
      </CardContent>
    </Card>
  );
}
