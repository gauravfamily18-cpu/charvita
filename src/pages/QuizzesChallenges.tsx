import { useState } from 'react';
import { ArrowLeft, BrainCircuit, Award, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Progress } from '@/components/ui/progress';

const quizQuestions = [
  {
    question: 'Which river is considered holy in Nashik?',
    options: ['Ganga', 'Godavari', 'Yamuna', 'Narmada'],
    answer: 'Godavari',
  },
  {
    question: 'Nashik is famous for the production of what beverage?',
    options: ['Tea', 'Coffee', 'Wine', 'Beer'],
    answer: 'Wine',
  },
  {
    question: 'Which of these is a famous ancient cave complex in Nashik?',
    options: ['Elephanta Caves', 'Ajanta Caves', 'Pandavleni Caves', 'Ellora Caves'],
    answer: 'Pandavleni Caves',
  },
  {
    question: 'The Kumbh Mela in Nashik is held once every ___ years.',
    options: ['4', '8', '12', '20'],
    answer: '12',
  },
  {
    question: 'Which temple in Nashik is one of the 12 Jyotirlingas?',
    options: ['Kalaram Temple', 'Trimbakeshwar Temple', 'Saptashrungi Temple', 'Muktidham Temple'],
    answer: 'Trimbakeshwar Temple',
  },
];

export function QuizzesChallenges() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswerClick = (option) => {
    if (option === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-primary p-4 text-white">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/options')}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Nashik Fun Quiz</h1>
            <p className="text-white/90 text-sm">Test your knowledge!</p>
          </div>
        </div>
      </header>

      <div className="p-4 flex justify-center items-center">
        <Card className="w-full max-w-md">
          {showScore ? (
            <CardContent className="p-6 flex flex-col items-center justify-center">
              <Award className="h-16 w-16 text-primary mb-4" />
              <CardTitle className="text-2xl mb-2">Quiz Completed!</CardTitle>
              <CardDescription className="text-lg mb-4">You scored {score} out of {quizQuestions.length}</CardDescription>
              <Button onClick={restartQuiz}><RefreshCw className="h-4 w-4 mr-2"/>Restart Quiz</Button>
            </CardContent>
          ) : (
            <CardContent className="p-6">
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Question {currentQuestion + 1}/{quizQuestions.length}</span>
                  <div className="flex items-center text-primary font-semibold">
                    <BrainCircuit className="h-4 w-4 mr-1"/> Score: {score}
                  </div>
                </div>
                <Progress value={((currentQuestion + 1) / quizQuestions.length) * 100} className="h-2"/>
              </div>
              <CardDescription className="text-lg mb-4">{quizQuestions[currentQuestion].question}</CardDescription>
              <div className="grid grid-cols-1 gap-2">
                {quizQuestions[currentQuestion].options.map((option, index) => (
                  <Button 
                    key={index} 
                    variant="outline" 
                    className="w-full justify-start p-4 h-auto text-left whitespace-normal" 
                    onClick={() => handleAnswerClick(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
