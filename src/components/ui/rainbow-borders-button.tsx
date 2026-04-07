import React from 'react';
import { cn } from '@/lib/utils';

interface RainbowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'outline' | 'filled';
}

export const RainbowButton = React.forwardRef<HTMLButtonElement, RainbowButtonProps>(
  ({ children, className, variant = 'outline', ...props }, ref) => {
    const isOutline = variant === 'outline';

    return (
      <div className="relative group/rainbow inline-flex rounded overflow-hidden p-[1.5px]">
        <span
          className="absolute inset-[-200%] animate-rainbow-spin"
          style={{
            background:
              'conic-gradient(from 0deg, hsl(43 80% 55%), hsl(160 70% 40%), hsl(43 80% 65%), hsl(160 50% 30%), hsl(43 80% 55%))',
          }}
        />
        <button
          ref={ref}
          className={cn(
            'relative inline-flex items-center gap-1.5 rounded font-body z-10 transition-all',
            isOutline
              ? 'px-3 py-1.5 bg-card text-primary/90 hover:text-primary text-[11px] uppercase tracking-wide'
              : 'px-4 py-2 text-sm bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground font-medium hover:brightness-110',
            className
          )}
          {...props}
        >
          {children}
        </button>
      </div>
    );
  }
);

RainbowButton.displayName = 'RainbowButton';
