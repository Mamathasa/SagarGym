import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className = '', hoverable = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg ${hoverable ? 'hover:shadow-xl' : ''} transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
