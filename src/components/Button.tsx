import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  to: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface ActionButtonProps extends BaseProps {
  to?: never;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | ActionButtonProps;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#6366F1] via-[#3B82F6] to-[#22D3EE] text-white font-semibold shadow-[0_8px_28px_rgba(99,102,241,0.35)] hover:shadow-[0_10px_32px_rgba(34,211,238,0.4)] hover:brightness-110',
  secondary:
    'bg-[#10162A] text-white border border-white/15 hover:border-[#22D3EE]/50 hover:bg-[#151D36]',
  outline:
    'bg-transparent text-white border border-[#6366F1]/40 hover:border-[#22D3EE] hover:bg-[#6366F1]/10',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm min-h-[40px]',
  md: 'px-6 py-3 text-sm min-h-[44px]',
  lg: 'px-7 py-3.5 text-base min-h-[48px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={props.onClick} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
