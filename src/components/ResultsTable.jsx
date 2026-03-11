import React from 'react';

/**
 * Ergebnistabelle: zeigt Name, Buy-in, Endstand und Differenz für jeden Spieler.
 * Props:
 *   results – Array von { name, buyIn, endAmount, net }
 */
export default function ResultsTable({ results }) {
  const totalBuyIn = results.reduce((s, p) => s + p.buyIn, 0);
  const totalEnd = results.reduce((s, p) => s + p.endAmount, 0);
  const totalNet = results.reduce((s, p) => s + p.net, 0);

  return (
    <div className="results-table-wrapper">
      <table className="results-table">
        <thead>
          <tr>
            <th>Spieler</th>
            <th>Buy-in</th>
            <th>Endstand</th>
            <th>Differenz</th>
          </tr>
        </thead>
        <tbody>
          {results.map((p) => (
            <tr key={p.id}>
              <td className="player-name-cell">{p.name}</td>
              <td>{formatEur(p.buyIn)}</td>
              <td>{formatEur(p.endAmount)}</td>
              <td>
                <span className={`diff ${p.net > 0 ? 'positive' : p.net < 0 ? 'negative' : 'zero'}`}>
                  {p.net > 0 ? '+' : ''}{formatEur(p.net)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>
              <strong>Gesamt</strong>
            </td>
            <td>
              <strong>{formatEur(totalBuyIn)}</strong>
            </td>
            <td>
              <strong>{formatEur(totalEnd)}</strong>
            </td>
            <td>
              <span className={`diff ${Math.abs(totalNet) < 0.02 ? 'zero' : 'negative'}`}>
                {formatEur(totalNet)}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function formatEur(value) {
  return value.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}
