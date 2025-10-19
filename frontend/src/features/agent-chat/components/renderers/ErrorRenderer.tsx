import React from 'react';
import { Alert, AlertTitle } from '@mui/material';

interface ErrorRendererProps {
  error: string;
}

/**
 * ErrorRenderer displays an error message associated with an event.  This
 * component is shown whenever an event has a non-empty `error` field.
 */
const ErrorRenderer: React.FC<ErrorRendererProps> = ({ error }) => {
  return (
    <Alert severity="error" sx={{ mt: 1 }}>
      <AlertTitle>Error</AlertTitle>
      {error}
    </Alert>
  );
};

export default ErrorRenderer;