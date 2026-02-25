import React from 'react';
import { Button, Card } from '../ui';

export interface SecondaryPanelProps {
  stepExplanation: string;
  promptText: string;
  onCopy?: () => void;
  onBuildInLovable?: () => void;
  onItWorked?: () => void;
  onError?: () => void;
  onAddScreenshot?: () => void;
}

export const SecondaryPanel: React.FC<SecondaryPanelProps> = ({
  stepExplanation,
  promptText,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
}) => {
  const containerStyle: React.CSSProperties = {
    flex: '0 0 30%',
    padding: 'var(--space-4)',
    backgroundColor: 'var(--color-bg-secondary)',
    borderLeft: '1px solid var(--color-border)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-3)',
    overflowY: 'auto',
  };

  const explanationStyle: React.CSSProperties = {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-base)',
    color: 'var(--color-text-secondary)',
    lineHeight: 'var(--leading-relaxed)',
  };

  const promptBoxStyle: React.CSSProperties = {
    backgroundColor: 'var(--color-bg-tertiary)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--border-radius-md)',
    padding: 'var(--space-2)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-sm)',
    color: 'var(--color-text-primary)',
    lineHeight: 'var(--leading-normal)',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    maxHeight: '200px',
    overflowY: 'auto',
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-2)',
  };

  const actionButtonsStyle: React.CSSProperties = {
    display: 'flex',
    gap: 'var(--space-2)',
    flexWrap: 'wrap',
  };

  return (
    <aside style={containerStyle}>
      <div>
        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>
          Step Guide
        </h4>
        <p style={explanationStyle}>{stepExplanation}</p>
      </div>

      <Card style={{ padding: 'var(--space-2)' }}>
        <h5 style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-2)', color: 'var(--color-text-secondary)' }}>
          Copy Prompt
        </h5>
        <div style={promptBoxStyle}>{promptText}</div>
      </Card>

      <div style={buttonGroupStyle}>
        <Button variant="secondary" onClick={onCopy} style={{ width: '100%' }}>
          Copy Prompt
        </Button>
        
        <Button variant="primary" onClick={onBuildInLovable} style={{ width: '100%' }}>
          Build in Lovable
        </Button>

        <div style={actionButtonsStyle}>
          <Button variant="secondary" size="sm" onClick={onItWorked} style={{ flex: 1 }}>
            It Worked
          </Button>
          <Button variant="secondary" size="sm" onClick={onError} style={{ flex: 1 }}>
            Error
          </Button>
        </div>
        
        <Button variant="ghost" size="sm" onClick={onAddScreenshot} style={{ width: '100%' }}>
          Add Screenshot
        </Button>
      </div>
    </aside>
  );
};

export default SecondaryPanel;
