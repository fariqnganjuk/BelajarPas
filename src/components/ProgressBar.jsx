import React from 'react';
import './ProgressBar.css';

export function ProgressBar({ current, total }) {
  const progress = (current / total) * 100;
  
  return (
    <div className="progress-container">
      <div className="progress-text">
        Pertanyaan {current} dari {total}
      </div>
      <div className="progress-track" aria-hidden="true">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        />
        <div className="progress-segments">
          {Array.from({ length: total }).map((_, i) => (
            <div 
              key={i} 
              className={`progress-segment ${i < current ? 'active' : ''}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
