import React, { useState } from 'react';
import { Button } from './Button';
import { validateName, validateEmail } from '../logic/validation';
import './LeadForm.css';

export function LeadForm({ name, setName, email, setEmail, onSubmit, onBackToQuiz }) {
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleNameChange = (e) => {
    const val = e.target.value;
    setName(val);
    setNameError(validateName(val));
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    setEmailError(validateEmail(val));
  };

  const handleNameBlur = () => {
    setNameError(validateName(name));
  };

  const handleEmailBlur = () => {
    setEmailError(validateEmail(email));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    setNameError(nameErr);
    setEmailError(emailErr);
    if (!nameErr && !emailErr) {
      onSubmit();
    }
  };

  return (
    <main className="leadform-container">
      <form className="leadform-content" onSubmit={handleSubmit}>
        <div className="leadform-header">
          <span className="leadform-badge">Hampir Selesai</span>
          <h2 className="leadform-title">Kenalan dulu, yuk!</h2>
          <p className="leadform-subtitle">Sebelum melihat hasil analisismu, masukkan nama dan emailmu di bawah ini.</p>
        </div>

        <div className="form-field">
          <label htmlFor="name">Nama Panggilan</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={handleNameChange}
            onBlur={handleNameBlur}
            className={nameError ? 'error-input' : ''}
            placeholder="Contoh: Rara, Dimas, Alex..."
          />
          {nameError && <p className="error-msg">{nameError}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="email">Alamat Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            onBlur={handleEmailBlur}
            className={emailError ? 'error-input' : ''}
            placeholder="Contoh: namamu@sekolah.id"
          />
          {emailError && <p className="error-msg">{emailError}</p>}
        </div>

        <div className="privacy-card">
          <p className="privacy-note">
            Tenang, data ini hanya tersimpan di browser untuk sesi kuis ini dan tidak pernah dikirim ke server luar. Aman 100%!
          </p>
        </div>

        <div className="leadform-actions">
          <Button variant="secondary" onClick={onBackToQuiz} type="button">
            Kembali
          </Button>
          <Button variant="primary" type="submit">
            Lihat Hasilku
          </Button>
        </div>
      </form>
    </main>
  );
}
