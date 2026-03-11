import React from 'react';

/**
 * Zeigt die berechneten Zahlungsanweisungen an.
 * Props:
 *   payments – Array von { from, to, amount }
 */
export default function PaymentList({ payments }) {
  if (payments.length === 0) {
    return (
      <div className="payment-list empty">
        <span className="payment-icon">🎉</span>
        <p>Niemand muss zahlen – alles ausgeglichen!</p>
      </div>
    );
  }

  return (
    <ul className="payment-list">
      {payments.map((pay, i) => (
        <li key={i} className="payment-item">
          <span className="payment-icon">💸</span>
          <span className="payment-text">
            <strong>{pay.from}</strong>
            <span className="arrow"> zahlt </span>
            <strong>{pay.to}</strong>
          </span>
          <span className="payment-amount">
            {pay.amount.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
          </span>
        </li>
      ))}
    </ul>
  );
}
