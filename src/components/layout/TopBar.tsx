import React from 'react';
import { StatusBadge, ProgressIndicator } from '../ui';
import type { StatusType } from '../ui';

export interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: StatusType;
}

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 'var(--top-bar-height)',
    padding: '0 var(--space-4)',
    backgroundColor: 'var(--color-bg-secondary)',
    borderBottom: '1px solid var(--color-border)',
    position: 'sticky',
    top: 0,
    zIndex: 'var(--z-sticky)',
  };

  const leftSectionStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    flex: 1,
  };

  const projectNameStyle: React.CSSProperties = {
    fontFamily: 'var(--font-serif)',
    fontSize: 'var(--text-lg)',
    fontWeight: 600,
    color: 'var(--color-text-primary)',
  };

  const centerSectionStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  };

  const rightSectionStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  };

  return (
    <header style={containerStyle}>
      <div style={leftSectionStyle}>
        <span style={projectNameStyle}>{projectName}</span>
      </div>
      <div style={centerSectionStyle}>
        <ProgressIndicator currentStep={currentStep} totalSteps={totalSteps} />
      </div>
      <div style={rightSectionStyle}>
        <StatusBadge status={status} />
      </div>
    </header>
  );
};

export default TopBar;
