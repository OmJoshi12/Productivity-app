import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'frontend/components';
import { ButtonKind } from 'frontend/types/button';
import routes from 'frontend/constants/routes';

export default function NotFound(): React.ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6 dark:bg-boxdark-2">
      <div className="w-full max-w-[500px] text-center">
        <h2 className="mb-4 text-4xl font-bold text-black dark:text-white">404</h2>
        <h3 className="mb-5 text-xl font-semibold text-black dark:text-white">
          Page Not Found
        </h3>
        <p className="mb-8 font-medium text-bodydark2">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to={routes.DASHBOARD}>
          <Button kind={ButtonKind.PRIMARY}>
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
