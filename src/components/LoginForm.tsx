
import { useForm } from 'react-hook-form';
import { useLoginMutation } from '../api/baseApi';


type LoginFormData = {
  email: string;
  password: string;
};

export function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LoginFormData>({
    mode: 'onChange',
  });

  const [loginUser] = useLoginMutation();

  const onSubmit = async (data: LoginFormData) => {
    try {
      await loginUser(data).unwrap();

      alert('Авторизація успішна!');
      reset();
    } catch (error: any) {
      if (error.status === 401) {
        setError('root', {
          type: 'server',
          message: 'Неправильний email або пароль.',
        });
      } else {
        setError('root', {
          type: 'server',
          message: 'Помилка авторизації. Спробуйте ще раз.',
        });
      }
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Авторизація</h2>

      <label>Email</label>
      <input
        type="email"
        placeholder="Введіть email"
        {...register('email', {
          required: 'Введіть email',
        })}
      />

      {errors.email && (
        <p className="form-error">{errors.email.message}</p>
      )}

      <label>Пароль</label>
      <input
        type="password"
        placeholder="Введіть пароль"
        {...register('password', {
          required: 'Введіть пароль',
          minLength: {
            value: 3,
            message: 'Пароль повинен містити мінімум 3 символи',
          },
        })}
      />

      {errors.password && (
        <p className="form-error">{errors.password.message}</p>
      )}

      {errors.root && (
        <p className="form-error">{errors.root.message}</p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Зачекайте...' : 'Увійти'}
      </button>
    </form>
  );
}
