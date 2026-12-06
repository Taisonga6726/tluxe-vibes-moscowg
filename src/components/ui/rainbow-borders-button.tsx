import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface RainbowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'outline' | 'filled';
}

export const RainbowButton = React.forwardRef<HTMLButtonElement, RainbowButtonProps>(
  ({ children, className, variant = 'outline', ...props }, ref) => {
    return (
      <Button ref={ref} variant={variant === 'outline' ? 'outline' : 'default'} className={cn(className)} {...props}>
        {children}
      </Button>
    );
  }
);

RainbowButton.displayName = 'RainbowButton';
