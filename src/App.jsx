// =====================================================================================
// Imports

import { Toaster } from 'sonner';

import AppRoutes from './routes/AppRoutes';

import AuthProvider from './contexts/AuthProvider';

// =====================================================================================
// Main Function

export default function App() {
  return (
    <AuthProvider>

      <AppRoutes />

      <Toaster
        position="top-right"
        richColors
        closeButton
      />

    </AuthProvider>
  );
}