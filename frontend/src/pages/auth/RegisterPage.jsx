import { Link } from 'react-router-dom';
import { RegisterForm } from '../../features/auth/components/RegisterForm';

export function RegisterPage() {
  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--color-text-primary)', margin: 0, letterSpacing: '-0.02em' }}>
          Create your account
        </h2>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', margin: '8px 0 0' }}>
          Get started with our clinic management platform
        </p>
      </div>

      <div style={{ marginBottom: 32 }}>
        <RegisterForm />
      </div>

      <div style={{ textAlign: 'center', fontSize: 14, color: 'var(--color-text-secondary)' }}>
        Already have an account?{' '}
        <Link
          to="/login"
          style={{
            color: 'var(--color-primary)',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'color var(--motion-normal) var(--ease-standard)'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--color-primary-hover)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--color-primary)'}
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}

export default RegisterPage;

