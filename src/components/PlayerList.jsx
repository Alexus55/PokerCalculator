import React from 'react';

/**
 * Liste aller Spieler mit Feldern für Buy-in, Endstand und einem Entfernen-Button.
 * Props:
 *   players      – Array von Spieler-Objekten { id, name, buyIn, endAmount }
 *   onChange(id, field, value) – Callback bei Feldänderung
 *   onRemove(id) – Callback zum Entfernen eines Spielers
 *   fieldErrors  – { [id]: { buyIn?, endAmount? } }
 */
export default function PlayerList({ players, onChange, onRemove, fieldErrors = {} }) {
  if (players.length === 0) {
    return (
      <p className="empty-hint">
        Noch keine Spieler. Füge oben Spieler hinzu oder lade die Beispieldaten.
      </p>
    );
  }

  return (
    <div className="player-list">
      {/* Header */}
      <div className="player-list-header">
        <span>Name</span>
        <span>Buy-in (€)</span>
        <span>Endstand (€)</span>
        <span></span>
      </div>

      {players.map((player) => {
        const errs = fieldErrors[player.id] || {};
        return (
          <div key={player.id} className="player-row">
            {/* Name (nur Anzeige) */}
            <span className="player-name">{player.name}</span>

            {/* Buy-in (editierbar) */}
            <div className="input-cell">
              <input
                type="number"
                min="0"
                step="0.01"
                value={player.buyIn}
                onChange={(e) => onChange(player.id, 'buyIn', e.target.value)}
                className={errs.buyIn ? 'error' : ''}
              />
              {errs.buyIn && <span className="field-error">{errs.buyIn}</span>}
            </div>

            {/* Endstand (editierbar) */}
            <div className="input-cell">
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Endstand"
                value={player.endAmount}
                onChange={(e) => onChange(player.id, 'endAmount', e.target.value)}
                className={errs.endAmount ? 'error' : ''}
              />
              {errs.endAmount && <span className="field-error">{errs.endAmount}</span>}
            </div>

            {/* Entfernen */}
            <button
              className="btn btn-remove"
              onClick={() => onRemove(player.id)}
              title="Spieler entfernen"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}
