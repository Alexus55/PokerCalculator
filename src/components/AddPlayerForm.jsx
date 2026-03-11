import React, { useState } from 'react';

/**
 * Formular zum Hinzufügen eines neuen Spielers.
 * Props:
 *   onAdd(player) – Callback mit dem neuen Spieler-Objekt
 */
export default function AddPlayerForm({ onAdd }) {
  const [name, setName] = useState('');
  const [buyIn, setBuyIn] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = 'Name darf nicht leer sein.';
    if (buyIn === '' || isNaN(Number(buyIn)) || Number(buyIn) < 0)
      errs.buyIn = 'Bitte gültige Zahl eingeben.';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAdd({ name: name.trim(), buyIn: buyIn, endAmount: '' });
    setName('');
    setBuyIn('');
    setErrors({});
  }

  return (
    <form className="add-player-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="player-name">Name</label>
          <input
            id="player-name"
            type="text"
            placeholder="z. B. Max"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="player-buyin">Buy-in (€)</label>
          <input
            id="player-buyin"
            type="number"
            min="0"
            step="0.01"
            placeholder="z. B. 50"
            value={buyIn}
            onChange={(e) => setBuyIn(e.target.value)}
            className={errors.buyIn ? 'error' : ''}
          />
          {errors.buyIn && <span className="field-error">{errors.buyIn}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          + Spieler hinzufügen
        </button>
      </div>
    </form>
  );
}
