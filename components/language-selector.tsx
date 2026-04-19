'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getRandomText } from '@/lib/text-data';

interface LanguageSelectorProps {
  onLanguageSelect: (language: 'english' | 'russian' | 'uzbek') => void;
  onBack: () => void;
}

const languages = [
  {
    id: 'english' as const,
    name: 'English',
    icon: '🇬🇧',
    description: 'Practice with English texts',
  },
  {
    id: 'russian' as const,
    name: 'Russian',
    icon: '🇷🇺',
    description: 'Кириллица и русский язык',
  },
  {
    id: 'uzbek' as const,
    name: 'Uzbek',
    icon: '🇺🇿',
    description: 'O\'zbek tili amaliyoti',
  },
];

export default function LanguageSelector({
  onLanguageSelect,
  onBack,
}: LanguageSelectorProps) {
  const handleLanguageSelect = (language: 'english' | 'russian' | 'uzbek') => {
    // Pre-load a random text and pass it along
    const randomText = getRandomText(language);
    onLanguageSelect(language);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Select a Language
        </h2>
        <p className="text-muted-foreground">
          Choose which language you would like to practice
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {languages.map((lang) => (
          <Card
            key={lang.id}
            className="p-6 cursor-pointer hover:shadow-lg hover:border-primary transition-all border-2"
            onClick={() => handleLanguageSelect(lang.id)}
          >
            <div className="mb-4">
              <div className="text-4xl mb-2">{lang.icon}</div>
              <h3 className="text-lg font-semibold text-foreground">
                {lang.name}
              </h3>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              {lang.description}
            </p>
            <Button
              className="w-full"
              onClick={() => handleLanguageSelect(lang.id)}
            >
              Select
            </Button>
          </Card>
        ))}
      </div>

      <Button
        onClick={onBack}
        variant="outline"
        className="w-full"
      >
        Back to Mode Selection
      </Button>
    </div>
  );
}
