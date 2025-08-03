import React, { useState } from 'react';

export default function VoiceOrder({ onResult }) {
  const [listening, setListening] = useState(false);
  const [err, setErr] = useState('');

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const startListening = () => {
    if (!SpeechRecognition) {
      setErr('Your browser does not support voice input.');
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.continuous = false;

    setListening(true);
    setErr('');
    rec.start();

    rec.onresult = (e) => {
      const spokenText = e.results[0][0].transcript;
      onResult(spokenText);          
      setListening(false);
    };
    rec.onerror = () => {
      setErr('Could not understand. Please try again.');
      setListening(false);
    };
    rec.onend = () => setListening(false);
  };

  return (
    <div className="mt-3">
      <button
        className={`btn ${listening ? 'btn-danger' : 'btn-secondary'} rounded-pill px-4`}
        onClick={startListening}
      >
        {listening ? 'Listening…' : '🎤 Speak Order'}
      </button>
      {err && <small className="text-danger d-block mt-1">{err}</small>}
    </div>
  );
}
