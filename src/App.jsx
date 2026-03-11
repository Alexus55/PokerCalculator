import React, { useState } from 'react';
import AddPlayerForm from './components/AddPlayerForm.jsx';
import PlayerList from './components/PlayerList.jsx';
import ResultsTable from './components/ResultsTable.jsx';
import PaymentList from './components/PaymentList.jsx';
import { calculateResults, calculatePayments, validateTotals } from './utils/calculations.js';

// Beispieldaten für den schnellen Start
const EXAMPLE_PLAYERS = [
  { id: 1, name: 'Max', buyIn: '50', endAmount: '35' },
  { id: 2, name: 'Anna', buyIn: '50', endAmount: '65' },
  { id: 3, name: 'Lukas', buyIn: '30', endAmount: '22' },
  { id: 4, name: 'David', buyIn: '30', endAmount: '38' },
];

let nextId = 5;

export default function App() {
  const [players, setPlayers] = useState(EXAMPLE_PLAYERS);
  const [results, setResults] = useState(null);
  const [payments, setPayments] = useState(null);
  const [totalsInfo, setTotalsInfo] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [globalError, setGlobalError] = useState('');

  // ──────────────────────────── Spieler verwalten ────────────────────────────

  function handleAddPlayer(player) {
    setPlayers((prev) => [...prev, { ...player, id: nextId++ }]);
    // Ergebnisse zurücksetzen, da sich die Liste geändert hat
    resetResults();
  }

  function handleChangePlayer(id, field, value) {
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
    // Feldfehler für dieses Feld löschen
    setFieldErrors((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), [field]: undefined },
    }));
    resetResults();
  }

  function handleRemovePlayer(id) {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
    resetResults();
  }

  // ──────────────────────────── Berechnung ───────────────────────────────────

  function handleCalculate() {
    setGlobalError('');

    // 1. Mindestanzahl prüfen
    if (players.length < 2) {
      setGlobalError('Es werden mindestens 2 Spieler benötigt.');
      return;
    }

    // 2. Alle Felder validieren
    const errs = {};
    let hasError = false;
    for (const p of players) {
      const pErrs = {};
      if (p.buyIn === '' || isNaN(Number(p.buyIn)) || Number(p.buyIn) < 0) {
        pErrs.buyIn = 'Ungültig';
        hasError = true;
      }
      if (p.endAmount === '' || isNaN(Number(p.endAmount)) || Number(p.endAmount) < 0) {
        pErrs.endAmount = 'Endstand eintragen';
        hasError = true;
      }
      if (Object.keys(pErrs).length > 0) errs[p.id] = pErrs;
    }

    if (hasError) {
      setFieldErrors(errs);
      setGlobalError('Bitte alle Felder korrekt ausfüllen.');
      return;
    }
    setFieldErrors({});

    // 3. Summen-Check
    const totals = validateTotals(players);
    setTotalsInfo(totals);

    // 4. Ergebnisse & Zahlungen berechnen
    setResults(calculateResults(players));
    setPayments(calculatePayments(players));
  }

  function resetResults() {
    setResults(null);
    setPayments(null);
    setTotalsInfo(null);
    setGlobalError('');
  }

  function handleReset() {
    setPlayers(EXAMPLE_PLAYERS);
    nextId = 5;
    resetResults();
    setFieldErrors({});
  }

  function handleClear() {
    setPlayers([]);
    nextId = 1;
    resetResults();
    setFieldErrors({});
  }

  // ──────────────────────────── Render ───────────────────────────────────────

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-title">
            <span className="header-icon">🃏</span>
            <div>
              <h1>Poker Abrechnung</h1>
              <p>Wer zahlt wem nach dem Abend?</p>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* ─── Spieler-Sektion ─── */}
        <section className="card">
          <div className="card-header">
            <h2>Spieler</h2>
            <span className="badge">{players.length}</span>
          </div>

          <AddPlayerForm onAdd={handleAddPlayer} />

          <PlayerList
            players={players}
            onChange={handleChangePlayer}
            onRemove={handleRemovePlayer}
            fieldErrors={fieldErrors}
          />
        </section>

        {/* ─── Aktionen ─── */}
        <div className="action-bar">
          {globalError && <p className="global-error">{globalError}</p>}
          <div className="action-buttons">
            <button className="btn btn-secondary" onClick={handleClear}>
              Leeren
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              Beispieldaten laden
            </button>
            <button
              className="btn btn-primary btn-large"
              onClick={handleCalculate}
              disabled={players.length < 2}
            >
              Abrechnung berechnen →
            </button>
          </div>
        </div>

        {/* ─── Ergebnisse ─── */}
        {results && (
          <>
            {/* Summen-Hinweis */}
            {totalsInfo && !totalsInfo.valid && (
              <div className="alert alert-warning">
                ⚠️ Die Gesamtsummen stimmen nicht überein: Buy-in gesamt{' '}
                <strong>
                  {totalsInfo.totalBuyIn.toLocaleString('de-DE', {
                    style: 'currency',
                    currency: 'EUR',
                  })}
                </strong>{' '}
                vs. Endstand gesamt{' '}
                <strong>
                  {totalsInfo.totalEnd.toLocaleString('de-DE', {
                    style: 'currency',
                    currency: 'EUR',
                  })}
                </strong>{' '}
                (Differenz:{' '}
                {totalsInfo.diff.toLocaleString('de-DE', {
                  style: 'currency',
                  currency: 'EUR',
                })}
                ). Bitte Eingaben prüfen.
              </div>
            )}
            {totalsInfo?.valid && (
              <div className="alert alert-success">
                ✅ Summen stimmen überein – Abrechnung ist korrekt.
              </div>
            )}

            {/* Ergebnistabelle */}
            <section className="card">
              <div className="card-header">
                <h2>Ergebnis</h2>
              </div>
              <ResultsTable results={results} />
            </section>

            {/* Zahlungen */}
            <section className="card">
              <div className="card-header">
                <h2>Zahlungen</h2>
                <span className="badge badge-green">{payments.length} Transaktion{payments.length !== 1 ? 'en' : ''}</span>
              </div>
              <PaymentList payments={payments} />
            </section>
          </>
        )}
      </main>

      <footer className="app-footer">
        Poker Abrechnung &mdash; Viel Glück beim nächsten Abend 🍀
      </footer>
    </div>
  );
}
