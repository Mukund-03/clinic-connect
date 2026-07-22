import { Outlet } from 'react-router-dom';

export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md bg-white p-8 rounded-lg border border-slate-200 shadow-sm">
        {children || <Outlet />}
      </div>
    </div>
  );
}

export default AuthLayout;
