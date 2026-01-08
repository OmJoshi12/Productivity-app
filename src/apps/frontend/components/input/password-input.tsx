import React, { useState } from 'react';

import Input from 'frontend/components/input/';

// Import eye icons
import eyeOpenIcon from '../../../../assets/img/icon/eye-open.svg';
import eyeClosedIcon from '../../../../assets/img/icon/eye-closed.svg';

interface PasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  name: string;
  placeholder: string;
  testId?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  error,
  name,
  placeholder,
  testId,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsPasswordVisible((prevState) => !prevState);
  };

  return (
    <Input
      data-testid="password"
      endEnhancer={
        <button
          onClick={togglePasswordVisibility}
          className="flex items-center justify-center p-1 rounded hover:bg-gray-100 transition-colors focus:outline-none"
          type="button"
          tabIndex={-1}
        >
          {isPasswordVisible ? (
            <img
              className="h-5 w-5 opacity-60 hover:opacity-100 transition-opacity"
              src={eyeClosedIcon}
              alt="hide password icon"
            />
          ) : (
            <img
              className="h-5 w-5 opacity-60 hover:opacity-100 transition-opacity"
              src={eyeOpenIcon}
              alt="show password icon"
            />
          )}
        </button>
      }
      {...props}
      error={error}
      testId={testId}
      name={name}
      placeholder={placeholder}
      type={isPasswordVisible ? 'text' : 'password'}
    />
  );
};

export default PasswordInput;
