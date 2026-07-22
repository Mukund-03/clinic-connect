import { Link } from 'react-router-dom';
import { RegisterForm } from '../../features/auth/components/RegisterForm';

export function RegisterPage() {
  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-blue-600 tracking-tight">ClinicConnect</h1>
        <h2 className="text-lg font-semibold text-slate-800 mt-2">Create your account</h2>
        <p className="text-sm text-slate-500 mt-1">Get started with our clinic management platform</p>
      </div>

      <div className="my-6">
        <RegisterForm />
      </div>

      <div className="text-center text-sm text-slate-600 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
          Sign in
        </Link>
      </div>
    </div>
  );
}

export default RegisterPage;

