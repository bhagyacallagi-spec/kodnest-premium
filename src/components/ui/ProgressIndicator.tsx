import React from 'react';

export interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-2)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-sm)',
    color: 'var(--color-text-secondary)',
  };

  const stepContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  };

  const dotStyle = (isActive: boolean): React.CSSProperties => ({
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: isActive ? 'var(--color-accent)' : 'var(--color-border)',
    transition: 'background-color var(--transition-fast)',
  });

  return (
    <div style={containerStyle}>
      <span>Step {currentStep} / {totalSteps}</span>
      <div style={stepContainerStyle}>
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            style={dotStyle(i < currentStep)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;
