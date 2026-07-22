import { Link } from 'react-router-dom';
import { LoginForm } from '../../features/auth/components/LoginForm';

export function LoginPage() {
  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-blue-600 tracking-tight">ClinicConnect</h1>
        <h2 className="text-lg font-semibold text-slate-800 mt-2">Welcome back</h2>
        <p className="text-sm text-slate-500 mt-1">Please enter your details to sign in</p>
      </div>

      <div className="my-6">
        <LoginForm />
      </div>

      <div className="text-center text-sm text-slate-600 mt-6">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
          Create an account
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;

