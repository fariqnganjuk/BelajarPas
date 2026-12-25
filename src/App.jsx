import React, { useState } from 'react';
import { LandingPage } from './screens/LandingPage';
import { Quiz } from './components/Quiz';
import { LeadForm } from './components/LeadForm';
import { Result } from './components/Result';
import { questions } from './data/questions';
import './styles/global.css';

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleStartQuiz = () => {
    setScreen('quiz');
    setCurrentQuestion(0);
    setAnswers({});
    setName('');
    setEmail('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizNext = () => {
    if (currentQuestion < 7) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setScreen('leadform');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizResult = () => {
    if (currentQuestion === 7 && Object.keys(answers).length === 8) {
      setScreen('result');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = () => {
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormBackToQuiz = () => {
    setScreen('quiz');
    setCurrentQuestion(7);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setScreen('landing');
    setCurrentQuestion(0);
    setAnswers({});
    setName('');
    setEmail('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      {screen === 'landing' && <LandingPage onStart={handleStartQuiz} />}
      {screen === 'quiz' && (
        <Quiz
          currentQuestion={currentQuestion}
          answers={answers}
          setCurrentQuestion={setCurrentQuestion}
          setAnswers={setAnswers}
          setScreen={setScreen}
          questions={questions}
          onResult={handleQuizResult}
        />
      )}
      {screen === 'leadform' && (
        <LeadForm
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          onSubmit={handleFormSubmit}
          onBackToQuiz={handleFormBackToQuiz}
        />
      )}
      {screen === 'result' && (
        <Result
          name={name}
          answers={answers}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
