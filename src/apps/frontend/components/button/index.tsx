import clsx from 'clsx';
import React, { PropsWithChildren } from 'react';

import Spinner from 'frontend/components/spinner/spinner';
import { ButtonKind, ButtonType } from 'frontend/types/button';

interface ButtonProps {
  disabled?: boolean;
  isLoading?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: ButtonType;
  kind?: ButtonKind;
  className?: string; // Allow custom class overrides
}

const ButtonClasses: Record<ButtonKind, string> = {
  [ButtonKind.PRIMARY]:
    'flex w-full items-center justify-center rounded-lg bg-primary py-3 px-6 font-medium text-white transition-all duration-200 ease-in-out hover:shadow-lg active:scale-95 active:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50',
  [ButtonKind.SECONDARY]:
    'flex w-full items-center justify-center rounded-lg border border-stroke bg-white py-3 px-6 font-medium text-black transition-all duration-200 ease-in-out hover:bg-gray-50 hover:shadow-card active:scale-95 dark:border-strokedark dark:bg-meta-4 dark:text-white dark:hover:bg-opacity-90',
  [ButtonKind.TERTIARY]:
    'bg-transparent text-center text-base font-medium text-primary transition-colors hover:text-primary/80 active:text-primary/70',
};

const DisabledClasses: Record<ButtonKind, string> = {
  [ButtonKind.PRIMARY]: 'cursor-not-allowed opacity-70 shadow-none',
  [ButtonKind.SECONDARY]: 'cursor-not-allowed opacity-70',
  [ButtonKind.TERTIARY]: 'cursor-not-allowed text-body',
};

const EnabledClasses: Record<ButtonKind, string> = {
  [ButtonKind.PRIMARY]: 'cursor-pointer hover:bg-opacity-90',
  [ButtonKind.SECONDARY]: 'cursor-pointer',
  [ButtonKind.TERTIARY]: 'cursor-pointer',
};

const Button: React.FC<PropsWithChildren<ButtonProps>> = ({
  children,
  disabled,
  isLoading,
  onClick,
  type = ButtonType.BUTTON,
  kind = ButtonKind.PRIMARY,
  className,
}) => (
  <button
    className={clsx(
      ButtonClasses[kind],
      disabled || isLoading ? DisabledClasses[kind] : EnabledClasses[kind],
      className
    )}
    disabled={disabled || isLoading}
    type={type}
    onClick={onClick}
  >
    {isLoading ? <Spinner /> : children}
  </button>
);

export default Button;
