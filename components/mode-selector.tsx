'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ModeSelectorProps {
  onModeSelect: (mode: 'random' | 'custom') => void;
}

export default function ModeSelector({ onModeSelect }: ModeSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Choose Your Practice Mode
        </h2>
        <p className="text-muted-foreground">
          Select how you want to practice your typing skills
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Random Mode Card */}
        <Card
          className="p-6 cursor-pointer hover:shadow-lg hover:border-primary transition-all border-2"
          onClick={() => onModeSelect('random')}
        >
          <div className="mb-4">
            <div className="text-4xl mb-2">🎲</div>
            <h3 className="text-xl font-semibold text-foreground">
              Random Text
            </h3>
          </div>
          <p className="text-muted-foreground text-sm mb-4">
            Practice with randomly selected texts in English, Russian, or Uzbek
          </p>
          <Button
            className="w-full"
            onClick={() => onModeSelect('random')}
          >
            Get Started
          </Button>
        </Card>

        {/* Custom Mode Card */}
        <Card
          className="p-6 cursor-pointer hover:shadow-lg hover:border-accent transition-all border-2"
          onClick={() => onModeSelect('custom')}
        >
          <div className="mb-4">
            <div className="text-4xl mb-2">✏️</div>
            <h3 className="text-xl font-semibold text-foreground">
              Custom Text
            </h3>
          </div>
          <p className="text-muted-foreground text-sm mb-4">
            Enter your own text to practice typing with personalized content
          </p>
          <Button
            className="w-full"
            onClick={() => onModeSelect('custom')}
          >
            Get Started
          </Button>
        </Card>
      </div>
    </div>
  );
}
