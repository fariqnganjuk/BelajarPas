import React from 'react';
import './OptionCard.css';

export function OptionCard({ questionId, option, selectedType, onSelect }) {
  const isSelected = selectedType === option.type;
  return (
    <label className="option-card" tabIndex="0">
      <input
        type="radio"
        name={`question-${questionId}`}
        value={option.type}
        checked={isSelected}
        onChange={() => onSelect(option.type)}
        className="option-input"
        aria-label={option.text}
      />
      <span className="option-text">{option.text}</span>
    </label>
  );
}