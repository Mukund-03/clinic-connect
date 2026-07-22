import { ConfigProvider } from 'antd';

export function AntdProvider({ children }) {
  return (
    <ConfigProvider>
      {children}
    </ConfigProvider>
  );
}
