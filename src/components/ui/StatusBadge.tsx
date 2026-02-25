import React from 'react';

export type StatusType = 'not-started' | 'in-progress' | 'shipped' | 'success' | 'warning';

export interface StatusBadgeProps {
  status: StatusType;
  children?: React.ReactNode;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, children }) => {
  const statusConfig: Record<StatusType, { label: string; bgColor: string; textColor: string }> = {
    'not-started': {
      label: 'Not Started',
      bgColor: 'var(--color-bg-tertiary)',
      textColor: 'var(--color-text-secondary)',
    },
    'in-progress': {
      label: 'In Progress',
      bgColor: 'var(--color-warning-light)',
      textColor: 'var(--color-warning)',
    },
    'shipped': {
      label: 'Shipped',
      bgColor: 'var(--color-success-light)',
      textColor: 'var(--color-success)',
    },
    'success': {
      label: 'Success',
      bgColor: 'var(--color-success-light)',
      textColor: 'var(--color-success)',
    },
    'warning': {
      label: 'Warning',
      bgColor: 'var(--color-warning-light)',
      textColor: 'var(--color-warning)',
    },
  };

  const config = statusConfig[status];

  const badgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: 'var(--space-1) var(--space-2)',
    backgroundColor: config.bgColor,
    color: config.textColor,
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-sm)',
    fontWeight: 500,
    borderRadius: 'var(--border-radius-sm)',
    whiteSpace: 'nowrap',
  };

  return (
    <span style={badgeStyle}>
      {children || config.label}
    </span>
  );
};

export default StatusBadge;
