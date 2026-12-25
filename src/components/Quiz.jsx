import React from 'react';
import { Button } from './Button';
import { ProgressBar } from './ProgressBar';
import { OptionCard } from './OptionCard';
import './Quiz.css';

export function Quiz({ currentQuestion, answers, setCurrentQuestion, setAnswers, setScreen, questions }) {
  const q = questions[currentQuestion];
  const selectedOption = answers[q.id] ?? null;

  const handleOptionSelect = (type) => {
    setAnswers(prev => ({ ...prev, [q.id]: type }));
  };

  const handleNext = () => {
    if (selectedOption) {
      if (currentQuestion < 7) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        setScreen('leadform');
      }
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else {
      setScreen('landing');
    }
  };

  return (
    <main className="quiz-container">
      <ProgressBar current={currentQuestion + 1} total={8} />
      <div className="quiz-content">
        <h2 className="quiz-question">Pertanyaan {currentQuestion + 1} dari 8</h2>
        <p className="quiz-situation">{q.situation}</p>

        <div className="options-grid">
          {q.options.map((opt, idx) => (
            <OptionCard
              key={idx}
              questionId={q.id}
              option={opt}
              selectedType={selectedOption}
              onSelect={handleOptionSelect}
            />
          ))}
        </div>

        <div className="quiz-actions">
          <Button
            variant="secondary"
            size="md"
            onClick={handleBack}
          >
            Kembali
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleNext}
            disabled={!selectedOption}
          >
            Lanjut
          </Button>
        </div>
      </div>
    </main>
  );
}
