import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0F0F0F] disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary:
        'bg-[#3461D2] hover:bg-[#4573E8] text-white focus:ring-[#3461D2] hover:shadow-lg hover:shadow-[#3461D2]/25',
      secondary:
        'bg-[#1A1A1A] hover:bg-[#252525] text-[#F0F0F0] border border-white/10 focus:ring-[#3461D2]',
      outline:
        'bg-transparent border-2 border-[#3461D2] text-[#3461D2] hover:bg-[#3461D2] hover:text-white focus:ring-[#3461D2]',
      ghost:
        'bg-transparent text-[#A0A0A0] hover:text-[#F0F0F0] hover:bg-white/5 focus:ring-[#3461D2]',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm rounded-md gap-1.5',
      md: 'px-5 py-2.5 text-sm rounded-lg gap-2',
      lg: 'px-7 py-3.5 text-base rounded-lg gap-2.5',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
