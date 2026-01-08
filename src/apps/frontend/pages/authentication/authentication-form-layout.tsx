import React from 'react';

interface AuthenticationFormLayoutProps {
  children: React.ReactNode;
}

const AuthenticationFormLayout: React.FC<AuthenticationFormLayoutProps> = ({
  children,
}) => (
  <div className="rounded-xl border border-stroke bg-white px-6 py-10 shadow-lg dark:border-strokedark dark:bg-boxdark sm:px-10">
    {children}
  </div>
);

export default AuthenticationFormLayout;
