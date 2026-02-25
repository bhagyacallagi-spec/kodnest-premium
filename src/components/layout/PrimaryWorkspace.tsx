import React from 'react';

export interface PrimaryWorkspaceProps {
  children: React.ReactNode;
}

export const PrimaryWorkspace: React.FC<PrimaryWorkspaceProps> = ({ children }) => {
  const containerStyle: React.CSSProperties = {
    flex: '0 0 70%',
    padding: 'var(--space-4)',
    backgroundColor: 'var(--color-bg-primary)',
    overflowY: 'auto',
    minHeight: 'calc(100vh - var(--top-bar-height) - var(--context-header-height) - var(--proof-footer-height))',
  };

  return (
    <main style={containerStyle}>
      {children}
    </main>
  );
};

export default PrimaryWorkspace;
