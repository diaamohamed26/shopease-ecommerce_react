import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export default function Button({
  children,
  variant = 'primary',
  ...props
}: Props) {
  return (
    <button className={`custom-button ${variant}`} {...props}>
      {children}
    </button>
  );
}
