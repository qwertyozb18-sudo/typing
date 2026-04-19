'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ResultsScreenProps {
  metrics: {
    wpm: number;
    accuracy: number;
    totalChars: number;
    correctChars: number;
    elapsedSeconds: number;
  };
  onReset: () => void;
  onRestart: () => void;
}

export default function ResultsScreen({ metrics, onReset, onRestart }: ResultsScreenProps) {
  // Save stats to localStorage on mount
  useEffect(() => {
    const savedStats = localStorage.getItem('typingStats');
    let stats = savedStats ? JSON.parse(savedStats) : {
      bestWpm: 0,
      bestAccuracy: 0,
      practiceCount: 0,
      totalChars: 0,
      correctChars: 0
    };

    stats.practiceCount += 1;
    stats.totalChars += metrics.totalChars;
    stats.correctChars += metrics.correctChars;
    
    if (metrics.wpm > stats.bestWpm) {
      stats.bestWpm = metrics.wpm;
    }
    
    if (metrics.accuracy > stats.bestAccuracy) {
      stats.bestAccuracy = metrics.accuracy;
    }

    localStorage.setItem('typingStats', JSON.stringify(stats));
  }, [metrics]);

  const getPerformanceMessage = () => {
    if (metrics.wpm >= 100 && metrics.accuracy >= 95) {
      return '🚀 Excellent! You are a typing master!';
    }
    if (metrics.wpm >= 80 && metrics.accuracy >= 90) {
      return '⭐ Great job! Keep practicing!';
    }
    if (metrics.wpm >= 60 && metrics.accuracy >= 85) {
      return '👏 Good effort! You are improving!';
    }
    if (metrics.accuracy >= 80) {
      return '💪 Nice start! Focus on speed now!';
    }
    return '📚 Keep practicing to improve!';
  };

  const performanceLevel = () => {
    if (metrics.accuracy >= 98) return 'Flawless';
    if (metrics.accuracy >= 95) return 'Excellent';
    if (metrics.accuracy >= 90) return 'Great';
    if (metrics.accuracy >= 85) return 'Good';
    if (metrics.accuracy >= 80) return 'Fair';
    return 'Needs Practice';
  };

  return (
    <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Performance Message */}
      <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20 text-center">
        <div className="text-2xl font-bold mb-2 text-foreground">
          {getPerformanceMessage()}
        </div>
        <div className="text-sm text-muted-foreground">
          Performance Level: <span className="font-semibold text-primary">{performanceLevel()}</span>
        </div>
      </Card>

      {/* Main Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-6 text-center">
          <div className="text-sm text-muted-foreground mb-2">Words Per Minute</div>
          <div className="text-5xl font-bold text-primary mb-1">
            {metrics.wpm}
          </div>
          <div className="text-xs text-muted-foreground">WPM</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-sm text-muted-foreground mb-2">Accuracy</div>
          <div className="text-5xl font-bold text-accent mb-1">
            {metrics.accuracy}%
          </div>
          <div className="text-xs text-muted-foreground">Correct</div>
        </Card>
      </div>

      {/* Detailed Stats */}
      <Card className="p-6 bg-card">
        <h3 className="font-semibold text-foreground mb-4">Detailed Statistics</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-muted-foreground">Time Elapsed</span>
            <span className="font-semibold text-foreground">
              {metrics.elapsedSeconds}s
            </span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-muted-foreground">Total Characters</span>
            <span className="font-semibold text-foreground">
              {metrics.totalChars}
            </span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-muted-foreground">Correct Characters</span>
            <span className="font-semibold text-green-600 dark:text-green-400">
              {metrics.correctChars}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Errors</span>
            <span className="font-semibold text-red-600 dark:text-red-400">
              {metrics.totalChars - metrics.correctChars}
            </span>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={onRestart}
          className="flex-1 h-12 text-base"
          variant="default"
        >
          Try Again
        </Button>
        <Button
          onClick={onReset}
          className="flex-1 h-12 text-base"
          variant="outline"
        >
          Back to Menu
        </Button>
      </div>
    </div>
  );
}

