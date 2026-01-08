import React, { PropsWithChildren } from 'react';

const AuthenticationPageLayout: React.FC<PropsWithChildren> = ({
  children,
}) => (
  <div className="flex min-h-screen w-full items-center justify-center bg-slate-50 p-4 dark:bg-boxdark-2">
    <div className="w-full max-w-lg">
      {children}
    </div>
  </div>
);

export default AuthenticationPageLayout;
