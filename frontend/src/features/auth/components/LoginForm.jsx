import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, Input, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { login } from '../../../services/auth.service';

const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
});

export function LoginForm() {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await login(data);
      localStorage.setItem('accessToken', res.accessToken);
      localStorage.setItem('refreshToken', res.refreshToken);
      localStorage.setItem('tokenType', res.tokenType);
      localStorage.setItem('expiresAt', res.expiresAt);
      localStorage.setItem('auth', JSON.stringify({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
        tokenType: res.tokenType,
        expiresAt: res.expiresAt,
      }));
      navigate('/');
    } catch (error) {
      // Errors are handled and displayed globally by the Axios response interceptor
    }
  };


  return (
    <Form layout="vertical" onFinish={handleSubmit(onSubmit)} requiredMark={false}>
      <Form.Item
        label="Email Address"
        validateStatus={errors.email ? 'error' : ''}
        help={errors.email?.message}
      >
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              autoFocus
              placeholder="e.g., doctor@clinicconnect.com"
              size="large"
              className="rounded-md"
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Password"
        validateStatus={errors.password ? 'error' : ''}
        help={errors.password?.message}
        className="mb-6"
      >
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input.Password
              {...field}
              placeholder="••••••••"
              size="large"
              className="rounded-md"
            />
          )}
        />
      </Form.Item>

      <Form.Item className="mb-0">
        <Button
          type="primary"
          htmlType="submit"
          loading={isSubmitting}
          block
          size="large"
          className="bg-blue-600 hover:bg-blue-700 border-none rounded-md font-medium"
        >
          Sign In
        </Button>
      </Form.Item>
    </Form>
  );
}

export default LoginForm;
