import React from 'react';
import { Button } from './Button';
import { SignalArt } from './SignalArt';
import { calculateScores, determineResult } from '../logic/scoring';
import { learningStyles } from '../data/styles';
import './Result.css';

export function Result({ name, answers, onReset }) {
  const scores = calculateScores(answers);
  const result = determineResult(scores);
  const primaryStyle = learningStyles[result.primary];
  const secondaryStyle = result.isTie ? learningStyles[result.secondary] : null;

  return (
    <main className="result-container">
      <div className="result-header">
        <h2 className="result-greeting">Halo, {name}!</h2>
        <p className="result-subtitle">
          {!result.isTie ? (
            <>Gaya belajar dominanmu adalah <strong>{primaryStyle.name}</strong></>
          ) : (
            <>Kombinasi gaya belajar kuat: <strong>{primaryStyle.name}</strong> & <strong>{secondaryStyle.name}</strong></>
          )}
        </p>
      </div>

      <div className="result-illustration">
        <SignalArt />
      </div>

      <div className="result-explanation">
        <p className="result-description">
          {primaryStyle.description}
          {result.isTie && (
            <span style={{ display: 'block', marginTop: '12px' }}>
              {secondaryStyle.description}
            </span>
          )}
        </p>

        <h3 className="result-tips-title">Tips Konkret Minggu Ini:</h3>
        <ul className="result-tips">
          {!result.isTie ? (
            primaryStyle.tips.map((tip, idx) => <li key={idx}>{tip}</li>)
          ) : (
            <>
              {primaryStyle.tips.slice(0, 2).map((tip, idx) => <li key={`p-${idx}`}>{tip} (Visual)</li>)}
              {secondaryStyle.tips.slice(0, 2).map((tip, idx) => <li key={`s-${idx}`}>{tip} ({secondaryStyle.name})</li>)}
            </>
          )}
        </ul>

        {result.isTie && (
          <div className="result-combination-note">
            Skormu berimbang antara kedua gaya di atas. Kamu bisa mempraktikkan tips dari keduanya secara bergantian!
          </div>
        )}

        <p className="result-honest">
          Hasil ini gambaran preferensi, bukan diagnosis atau batas kemampuan.
        </p>
      </div>

      <div className="result-scores">
        <div className="score-row">
          <span className="score-label">Visual</span>
          <div className="score-track">
            <div 
              className="score-fill" 
              style={{ width: `${(scores.V / 8) * 100}%`, backgroundColor: 'var(--color-visual)' }} 
            />
          </div>
          <span className="score-count">{scores.V} dari 8</span>
        </div>
        <div className="score-row">
          <span className="score-label">Auditori</span>
          <div className="score-track">
            <div 
              className="score-fill" 
              style={{ width: `${(scores.A / 8) * 100}%`, backgroundColor: 'var(--color-auditory)' }} 
            />
          </div>
          <span className="score-count">{scores.A} dari 8</span>
        </div>
        <div className="score-row">
          <span className="score-label">Kinestetik</span>
          <div className="score-track">
            <div 
              className="score-fill" 
              style={{ width: `${(scores.K / 8) * 100}%`, backgroundColor: 'var(--color-kinesthetic)' }} 
            />
          </div>
          <span className="score-count">{scores.K} dari 8</span>
        </div>
      </div>

      <div className="result-actions">
        <Button variant="primary" size="lg" onClick={onReset}>
          Ulangi Kuis
        </Button>
      </div>
    </main>
  );
}
