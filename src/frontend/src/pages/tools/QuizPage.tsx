import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';

const quizzes = [
  {
    id: 'neurodiversity-basics',
    title: 'Neurodiversity Basics',
    questions: [
      {
        question: 'What does neurodiversity refer to?',
        options: [
          'A medical condition that needs to be cured',
          'Natural variation in human brain function and cognition',
          'A learning disability',
          'A mental illness',
        ],
        correctAnswer: 1,
      },
      {
        question: 'Which of the following is an example of neurodiversity?',
        options: ['Autism', 'ADHD', 'Dyslexia', 'All of the above'],
        correctAnswer: 3,
      },
    ],
  },
];

export default function QuizPage() {
  const navigate = useNavigate();
  const [selectedQuiz, setSelectedQuiz] = useState<typeof quizzes[0] | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  if (!selectedQuiz) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <Button variant="ghost" onClick={() => navigate({ to: '/tools' })}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Tools
        </Button>

        <div>
          <h1 className="text-3xl font-bold mb-2">Quizzes</h1>
          <p className="text-muted-foreground">Test your knowledge</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizzes.map((quiz) => (
            <Card
              key={quiz.id}
              className="cursor-pointer hover:shadow-lg transition-all"
              onClick={() => setSelectedQuiz(quiz)}
            >
              <CardHeader>
                <CardTitle>{quiz.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{quiz.questions.length} questions</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <Button variant="ghost" onClick={() => setSelectedQuiz(null)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Quizzes
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Quiz Complete!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">
                {score} / {selectedQuiz.questions.length}
              </p>
              <p className="text-muted-foreground">
                You scored {Math.round((score / selectedQuiz.questions.length) * 100)}%
              </p>
            </div>

            <div className="space-y-4 mt-6">
              {selectedQuiz.questions.map((q, index) => {
                const isCorrect = answers[index] === q.correctAnswer;
                return (
                  <div key={index} className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    )}
                    <div>
                      <p className="font-medium">{q.question}</p>
                      <p className="text-sm text-muted-foreground">
                        Your answer: {q.options[answers[index]]}
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-green-600">
                          Correct answer: {q.options[q.correctAnswer]}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <Button
              onClick={() => {
                setCurrentQuestion(0);
                setSelectedAnswer(null);
                setShowResult(false);
                setScore(0);
                setAnswers([]);
              }}
              className="w-full"
            >
              Retake Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = selectedQuiz.questions[currentQuestion];

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (selectedAnswer === question.correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion < selectedQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => setSelectedQuiz(null)}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Quizzes
      </Button>

      <div>
        <h1 className="text-2xl font-bold mb-2">{selectedQuiz.title}</h1>
        <p className="text-muted-foreground">
          Question {currentQuestion + 1} of {selectedQuiz.questions.length}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{question.question}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => setSelectedAnswer(parseInt(value))}>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Button onClick={handleNext} disabled={selectedAnswer === null} className="w-full">
        {currentQuestion < selectedQuiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
      </Button>
    </div>
  );
}
