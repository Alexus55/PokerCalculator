/**
 * Poker-Abrechnungsrechner – Berechnungslogik
 * Alle Funktionen sind reine Funktionen ohne Seiteneffekte.
 */

/**
 * Rundet einen Betrag auf 2 Dezimalstellen.
 */
export function round(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Berechnet für jeden Spieler:
 *   net   = Endgeld − Startgeld  (positiv = Gewinn, negativ = Verlust)
 *   buyIn / endAmount als Zahlen
 */
export function calculateResults(players) {
  return players.map((p) => ({
    ...p,
    buyIn: parseFloat(p.buyIn),
    endAmount: parseFloat(p.endAmount),
    net: round(parseFloat(p.endAmount) - parseFloat(p.buyIn)),
  }));
}

/**
 * Prüft, ob Summe aller Startgelder == Summe aller Endgelder.
 * Kleine Rundungstoleranz (0.02 €) wird toleriert.
 */
export function validateTotals(players) {
  const totalBuyIn = players.reduce((sum, p) => sum + parseFloat(p.buyIn || 0), 0);
  const totalEnd = players.reduce((sum, p) => sum + parseFloat(p.endAmount || 0), 0);
  const diff = Math.abs(round(totalBuyIn - totalEnd));
  return { valid: diff <= 0.02, totalBuyIn: round(totalBuyIn), totalEnd: round(totalEnd), diff };
}

/**
 * Berechnet die minimal nötigen Zahlungen, damit alle Spieler ausgeglichen sind.
 *
 * Algorithmus (Greedy):
 *   1. Ermittle Netto-Saldo jedes Spielers.
 *   2. Teile in Gläubiger (net > 0) und Schuldner (net < 0) auf.
 *   3. Sortiere beide Listen absteigend nach Betrag.
 *   4. Gleiche immer den größten Schuldner mit dem größten Gläubiger aus,
 *      bis alle Salden bei 0 liegen.
 *
 * Ergebnis: Array von { from, to, amount }
 */
export function calculatePayments(players) {
  const results = calculateResults(players);

  // Positive Salden = Gläubiger, negative = Schuldner
  let creditors = results
    .filter((p) => p.net > 0.005)
    .map((p) => ({ name: p.name, balance: p.net }))
    .sort((a, b) => b.balance - a.balance);

  let debtors = results
    .filter((p) => p.net < -0.005)
    .map((p) => ({ name: p.name, balance: -p.net })) // balance ist positiv
    .sort((a, b) => b.balance - a.balance);

  const payments = [];

  // Greedy-Ausgleich
  let ci = 0;
  let di = 0;
  while (ci < creditors.length && di < debtors.length) {
    const amount = round(Math.min(creditors[ci].balance, debtors[di].balance));

    if (amount > 0.005) {
      payments.push({
        from: debtors[di].name,
        to: creditors[ci].name,
        amount,
      });
    }

    creditors[ci].balance = round(creditors[ci].balance - amount);
    debtors[di].balance = round(debtors[di].balance - amount);

    if (creditors[ci].balance < 0.005) ci++;
    if (debtors[di].balance < 0.005) di++;
  }

  return payments;
}
