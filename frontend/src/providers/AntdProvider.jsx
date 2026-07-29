import { ConfigProvider, App as AntdApp } from 'antd';
import { antdTheme } from '../design-system/theme/antdTheme';

/**
 * AntdProvider — Wraps children in Ant Design's ConfigProvider with
 * the centralized ClinicConnect theme. All antd component styling
 * is controlled from design-system/theme/antdTheme.js.
 */
export function AntdProvider({ children }) {
  return (
    <ConfigProvider theme={antdTheme}>
      <AntdApp>
        {children}
      </AntdApp>
    </ConfigProvider>
  );
}

export default AntdProvider;
