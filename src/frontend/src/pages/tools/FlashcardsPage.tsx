import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, RotateCw } from 'lucide-react';

const flashcardDecks = [
  {
    id: 'social-skills',
    title: 'Social Skills',
    cards: [
      { front: 'What is active listening?', back: 'Fully concentrating on what is being said, understanding the message, and responding thoughtfully.' },
      { front: 'How do you start a conversation?', back: 'Greet the person, introduce yourself, and ask an open-ended question about a shared interest or situation.' },
      { front: 'What is personal space?', back: 'The physical distance people prefer to keep between themselves and others, typically about an arm\'s length.' },
    ],
  },
];

export default function FlashcardsPage() {
  const navigate = useNavigate();
  const [selectedDeck, setSelectedDeck] = useState<typeof flashcardDecks[0] | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!selectedDeck) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <Button variant="ghost" onClick={() => navigate({ to: '/tools' })}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Tools
        </Button>

        <div>
          <h1 className="text-3xl font-bold mb-2">Flashcards</h1>
          <p className="text-muted-foreground">Select a deck to start learning</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {flashcardDecks.map((deck) => (
            <Card
              key={deck.id}
              className="cursor-pointer hover:shadow-lg transition-all"
              onClick={() => setSelectedDeck(deck)}
            >
              <CardHeader>
                <CardTitle>{deck.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{deck.cards.length} cards</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const currentCard = selectedDeck.cards[currentCardIndex];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => setSelectedDeck(null)}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Decks
      </Button>

      <div>
        <h1 className="text-2xl font-bold mb-2">{selectedDeck.title}</h1>
        <p className="text-muted-foreground">
          Card {currentCardIndex + 1} of {selectedDeck.cards.length}
        </p>
      </div>

      <Card
        className="min-h-[300px] cursor-pointer hover:shadow-lg transition-all"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <CardContent className="flex items-center justify-center min-h-[300px] p-8">
          <div className="text-center space-y-4">
            <p className="text-lg font-medium">{isFlipped ? currentCard.back : currentCard.front}</p>
            <Button variant="ghost" size="sm">
              <RotateCw className="h-4 w-4 mr-2" />
              {isFlipped ? 'Show Question' : 'Show Answer'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => {
            setCurrentCardIndex(Math.max(0, currentCardIndex - 1));
            setIsFlipped(false);
          }}
          disabled={currentCardIndex === 0}
        >
          Previous
        </Button>
        <Button
          onClick={() => {
            setCurrentCardIndex(Math.min(selectedDeck.cards.length - 1, currentCardIndex + 1));
            setIsFlipped(false);
          }}
          disabled={currentCardIndex === selectedDeck.cards.length - 1}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
