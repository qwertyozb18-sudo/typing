'use client';

import { useState, useEffect, useCallback } from 'react';
import ModeSelector from '@/components/mode-selector';
import LanguageSelector from '@/components/language-selector';
import CustomTextInput from '@/components/custom-text-input';
import TypingExercise from '@/components/typing-exercise';
import { getRandomText } from '@/lib/text-data';

type Page = 'home' | 'language' | 'custom' | 'exercise';

export default function Home() {
  const [page, setPage] = useState<Page>('home');
  const [text, setText] = useState('');
  const [language, setLanguage] = useState<'english' | 'russian' | 'uzbek'>('english');
  const [stats, setStats] = useState<any>(null);

  const loadStats = useCallback(() => {
    const savedStats = localStorage.getItem('typingStats');
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error('Failed to load stats', e);
      }
    }
  }, []);

  // Load stats from localStorage on mount
  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const handleModeSelect = (mode: 'random' | 'custom') => {
    if (mode === 'random') {
      setPage('language');
    } else {
      setPage('custom');
    }
  };

  const handleLanguageSelect = (lang: 'english' | 'russian' | 'uzbek') => {
    setLanguage(lang);
    const randomText = getRandomText(lang);
    setText(randomText);
    setPage('exercise');
  };

  const handleCustomText = (customText: string) => {
    setText(customText);
    setPage('exercise');
  };

  const handleReset = () => {
    loadStats();
    setPage('home');
    setText('');
  };

  const handleRestart = () => {
    // We keep the same text but toggle the component to reset its internal state
    // One way is to briefly clear the text or use a key
    const currentText = text;
    setText('');
    setTimeout(() => setText(currentText), 0);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 tracking-tight">
            TypeMaster
          </h1>
          <p className="text-lg text-muted-foreground">
            Improve your typing speed and accuracy in multiple languages
          </p>
        </header>

        {/* Main Content */}
        <div className="bg-card rounded-xl shadow-lg p-8 border border-border">
          {page === 'home' && (
            <div className="space-y-8">
              <ModeSelector onModeSelect={handleModeSelect} />
              
              {/* Stats Section */}
              {stats && (
                <div className="pt-8 border-t border-border animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Your Progress
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-lg bg-primary/5">
                      <div className="text-2xl font-bold text-primary">
                        {stats.bestWpm || 0}
                      </div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider">
                        Best WPM
                      </div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-accent/5">
                      <div className="text-2xl font-bold text-accent">
                        {stats.bestAccuracy || 0}%
                      </div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider">
                        Best Accuracy
                      </div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-secondary/5">
                      <div className="text-2xl font-bold text-foreground">
                        {stats.practiceCount || 0}
                      </div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider">
                        Sessions
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {page === 'language' && (
            <LanguageSelector
              onLanguageSelect={handleLanguageSelect}
              onBack={() => setPage('home')}
            />
          )}

          {page === 'custom' && (
            <CustomTextInput
              onSubmit={handleCustomText}
              onBack={() => setPage('home')}
            />
          )}

          {page === 'exercise' && text && (
            <TypingExercise
              key={text}
              text={text}
              onReset={handleReset}
              onRestart={handleRestart}
            />
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-muted-foreground text-sm">
          <p>Practice typing daily to improve your speed and accuracy</p>
        </footer>
      </div>
    </main>
  );
}

