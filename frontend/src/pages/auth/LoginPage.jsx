import { Link } from 'react-router-dom';
import { LoginForm } from '../../features/auth/components/LoginForm';

export function LoginPage() {
  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--color-text-primary)', margin: 0, letterSpacing: '-0.02em' }}>
          Welcome back
        </h2>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', margin: '8px 0 0' }}>
          Please enter your details to sign in
        </p>
      </div>

      <div style={{ marginBottom: 32 }}>
        <LoginForm />
      </div>

      <div style={{ textAlign: 'center', fontSize: 14, color: 'var(--color-text-secondary)' }}>
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          style={{
            color: 'var(--color-primary)',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'color var(--motion-normal) var(--ease-standard)'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--color-primary-hover)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--color-primary)'}
        >
          Create an account
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;

