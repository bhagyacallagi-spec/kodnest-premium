import React from 'react';

export interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export const ContextHeader: React.FC<ContextHeaderProps> = ({
  headline,
  subtext,
}) => {
  const containerStyle: React.CSSProperties = {
    padding: 'var(--space-4) var(--space-4) var(--space-3)',
    borderBottom: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-bg-primary)',
  };

  const headlineStyle: React.CSSProperties = {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-3xl)',
    fontWeight: 600,
    color: 'var(--color-text-primary)',
    marginBottom: 'var(--space-2)',
    lineHeight: 'var(--leading-tight)',
  };

  const subtextStyle: React.CSSProperties = {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-lg)',
    color: 'var(--color-text-secondary)',
    lineHeight: 'var(--leading-relaxed)',
    maxWidth: 'var(--max-width-text)',
  };

  return (
    <div style={containerStyle}>
      <h1 style={headlineStyle}>{headline}</h1>
      <p style={subtextStyle}>{subtext}</p>
    </div>
  );
};

export default ContextHeader;
