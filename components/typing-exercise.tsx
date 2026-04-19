'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { calculateMetrics } from '@/lib/text-data';
import ResultsScreen from './results-screen';

interface TypingExerciseProps {
  text: string;
  onReset: () => void;
  onRestart: () => void;
}

export default function TypingExercise({ text, onReset, onRestart }: TypingExerciseProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Auto-focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, [text]);

  // Timer effect
  useEffect(() => {
    if (!startTime || isCompleted) return;

    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
    }, 100);

    return () => clearInterval(interval);
  }, [startTime, isCompleted]);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newInput = e.target.value;
    
    // Prevent typing beyond text length
    if (newInput.length > text.length) return;

    if (!startTime && newInput.length > 0) {
      setStartTime(Date.now());
    }

    setInput(newInput);

    // Check if user has completed typing the entire text
    if (newInput === text) {
      setIsCompleted(true);
    }
  };

  // Count correct characters
  const correctChars = Array.from(input).filter(
    (char, index) => char === text[index]
  ).length;

  const metrics = calculateMetrics(input.length, correctChars, elapsedSeconds);

  // Get character status for display
  const getCharacterClass = (index: number): string => {
    if (index < input.length) {
      return input[index] === text[index]
        ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950'
        : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950';
    }
    if (index === input.length) {
      return 'bg-blue-100 dark:bg-blue-900 ring-2 ring-blue-500 animate-pulse';
    }
    return 'text-muted-foreground';
  };

  if (isCompleted) {
    return (
      <ResultsScreen
        metrics={metrics}
        onReset={onReset}
        onRestart={onRestart}
      />
    );
  }


  return (
    <div className="w-full space-y-6">
      {/* Metrics Display */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <div className="text-sm text-muted-foreground mb-1">WPM</div>
          <div className="text-3xl font-bold text-primary">
            {metrics.wpm}
          </div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-sm text-muted-foreground mb-1">Accuracy</div>
          <div className="text-3xl font-bold text-accent">
            {metrics.accuracy}%
          </div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-sm text-muted-foreground mb-1">Time</div>
          <div className="text-3xl font-bold text-foreground">
            {elapsedSeconds}s
          </div>
        </Card>
      </div>

      {/* Text Display */}
      <Card className="p-8 bg-card min-h-[150px] overflow-hidden">
        <div className="text-lg leading-relaxed font-mono tracking-wide flex flex-wrap gap-y-1 break-all">
          {Array.from(text).map((char, index) => (
            <span
              key={index}
              className={`px-0.5 py-1 rounded transition-colors ${getCharacterClass(index)}`}
            >
              {char === ' ' ? '·' : char}
            </span>
          ))}
        </div>
      </Card>


      {/* Input Field */}
      <div>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Click here and start typing..."
          className="w-full px-4 py-3 border-2 border-input bg-background text-foreground rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 font-mono"
        />
        <div className="mt-2 text-sm text-muted-foreground">
          {input.length} / {text.length} characters
        </div>
      </div>

      {/* Reset Button */}
      <Button
        onClick={onReset}
        variant="outline"
        className="w-full"
      >
        Try Different Text
      </Button>
    </div>
  );
}
