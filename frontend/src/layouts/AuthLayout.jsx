import { Outlet } from 'react-router-dom';
import Logo from '../components/layout/Logo';
import AppCard from '../components/common/AppCard';

export function AuthLayout({ children }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-background)',
        padding: '24px',
      }}
    >
      <div style={{ marginBottom: 32 }}>
        <Logo />
      </div>
      
      <AppCard
        style={{
          width: '100%',
          maxWidth: 440,
        }}
        padding="32px"
      >
        {children || <Outlet />}
      </AppCard>
    </div>
  );
}

export default AuthLayout;
