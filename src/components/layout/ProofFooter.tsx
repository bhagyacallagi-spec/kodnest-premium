import React from 'react';

export interface ProofItem {
  id: string;
  label: string;
  checked: boolean;
  proofInput?: string;
}

export interface ProofFooterProps {
  items: ProofItem[];
  onCheckChange?: (id: string, checked: boolean) => void;
  onProofInputChange?: (id: string, value: string) => void;
}

export const ProofFooter: React.FC<ProofFooterProps> = ({
  items,
  onCheckChange,
  onProofInputChange,
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-4)',
    height: 'var(--proof-footer-height)',
    padding: '0 var(--space-4)',
    backgroundColor: 'var(--color-bg-secondary)',
    borderTop: '1px solid var(--color-border)',
    position: 'sticky',
    bottom: 0,
    zIndex: 'var(--z-sticky)',
  };

  const itemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-2)',
  };

  const checkboxStyle = (checked: boolean): React.CSSProperties => ({
    width: '18px',
    height: '18px',
    border: `2px solid ${checked ? 'var(--color-accent)' : 'var(--color-border)'}`,
    borderRadius: 'var(--border-radius-sm)',
    backgroundColor: checked ? 'var(--color-accent)' : 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
  });

  const checkmarkStyle: React.CSSProperties = {
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: 'bold',
  };

  const labelStyle = (checked: boolean): React.CSSProperties => ({
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-sm)',
    color: checked ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
    fontWeight: checked ? 500 : 400,
    textDecoration: checked ? 'line-through' : 'none',
    transition: 'all var(--transition-fast)',
  });

  const inputStyle: React.CSSProperties = {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-sm)',
    padding: 'var(--space-1) var(--space-2)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--border-radius-sm)',
    backgroundColor: 'var(--color-bg-primary)',
    color: 'var(--color-text-primary)',
    width: '120px',
    outline: 'none',
  };

  return (
    <footer style={containerStyle}>
      {items.map((item) => (
        <div key={item.id} style={itemStyle}>
          <div
            style={checkboxStyle(item.checked)}
            onClick={() => onCheckChange?.(item.id, !item.checked)}
            role="checkbox"
            aria-checked={item.checked}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onCheckChange?.(item.id, !item.checked);
              }
            }}
          >
            {item.checked && <span style={checkmarkStyle}>✓</span>}
          </div>
          <span style={labelStyle(item.checked)}>{item.label}</span>
          {item.checked && onProofInputChange && (
            <input
              type="text"
              placeholder="Proof..."
              value={item.proofInput || ''}
              onChange={(e) => onProofInputChange(item.id, e.target.value)}
              style={inputStyle}
            />
          )}
        </div>
      ))}
    </footer>
  );
};

export default ProofFooter;
