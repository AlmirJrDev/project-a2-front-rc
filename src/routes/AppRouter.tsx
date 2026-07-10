import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';

const LoginPage = lazy(() =>
  import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })),
);
const CreateAccountPage = lazy(() =>
  import('@/pages/CreateAccountPage').then((m) => ({ default: m.CreateAccountPage })),
);
const SendCodePage = lazy(() =>
  import('@/pages/SendCodePage').then((m) => ({ default: m.SendCodePage })),
);
const CodePage = lazy(() => import('@/pages/CodePage').then((m) => ({ default: m.CodePage })));
const PartnerPage = lazy(() =>
  import('@/pages/PartnerPage').then((m) => ({ default: m.PartnerPage })),
);
const ProfilePage = lazy(() =>
  import('@/pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);

function ScreenLoader() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-brand-blush">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/criar-conta', element: <CreateAccountPage /> },
  { path: '/enviar-codigo', element: <SendCodePage /> },
  { path: '/codigo', element: <CodePage /> },
  { path: '/par', element: <PartnerPage /> },
  { path: '/perfil', element: <ProfilePage /> },
  { path: '*', element: <Navigate to="/login" replace /> },
]);

export function AppRouter() {
  return (
    <Suspense fallback={<ScreenLoader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
