import React from 'react';

const DEFAULT_ITEMS = [
  { id: 'ui', label: 'UI Built', checked: false },
  { id: 'logic', label: 'Logic Working', checked: false },
  { id: 'test', label: 'Test Passed', checked: false },
  { id: 'deployed', label: 'Deployed', checked: false },
];

export function ProofFooter({ items = DEFAULT_ITEMS }) {
  return (
    <footer className="proof-footer">
      <p className="proof-footer__title">Proof</p>
      <ul className="checklist">
        {items.map((item) => (
          <li key={item.id} className="checklist-item">
            {item.label}
          </li>
        ))}
      </ul>
    </footer>
  );
}
