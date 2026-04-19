'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface CustomTextInputProps {
  onSubmit: (text: string) => void;
  onBack: () => void;
}

export default function CustomTextInput({
  onSubmit,
  onBack,
}: CustomTextInputProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (text.trim().length < 10) {
      setError('Please enter at least 10 characters');
      return;
    }
    onSubmit(text.trim());
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Enter Your Custom Text
        </h2>
        <p className="text-muted-foreground">
          Paste or type any text you want to practice with
        </p>
      </div>

      <Card className="p-6">
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError('');
          }}
          placeholder="Enter your text here... (minimum 10 characters)"
          className="w-full h-48 px-4 py-3 border-2 border-input bg-background text-foreground rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 font-mono text-sm resize-none"
        />
        {error && (
          <div className="mt-2 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}
        <div className="mt-2 text-sm text-muted-foreground">
          {text.length} characters
        </div>
      </Card>

      <div className="flex gap-3">
        <Button
          onClick={handleSubmit}
          className="flex-1 h-12 text-base"
          disabled={text.trim().length < 10}
        >
          Start Practice
        </Button>
        <Button
          onClick={onBack}
          variant="outline"
          className="flex-1 h-12 text-base"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
