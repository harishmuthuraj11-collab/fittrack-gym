import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  default:
    'bg-[#FF5722] text-white hover:bg-[#FF8A00] shadow-md focus-visible:ring-[#FF8A00]',
  secondary:
    'bg-[#202020] text-white border border-[#333333] hover:border-[#FF5722] hover:text-[#FF8A00] focus-visible:ring-[#FF5722]',
  outline:
    'border border-[#333333] bg-transparent text-white hover:border-[#FF5722] hover:text-[#FF8A00] focus-visible:ring-[#FF5722]',
  ghost:
    'bg-transparent text-[#BDBDBD] hover:bg-[#202020] hover:text-white focus-visible:ring-[#FF5722]',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  default: 'min-h-[44px] px-5 py-2.5 text-sm',
  sm: 'min-h-[38px] px-3.5 py-2 text-xs',
  lg: 'min-h-[50px] px-7 py-3 text-base',
  icon: 'h-10 w-10 p-0',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
