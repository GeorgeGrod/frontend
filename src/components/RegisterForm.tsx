
import { useForm } from 'react-hook-form';
import { useRegisterMutation } from '../api/baseApi';



type RegisterFormData = {
  email: string;
  password: string;
};

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegisterFormData>({
    mode: 'onChange',
  });

  const [registerUser] = useRegisterMutation();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data).unwrap();

      alert('Реєстрація успішна!');
      reset();
    } catch (error: any) {
      if (error.status === 409) {
        setError('root', {
          type: 'server',
          message: 'Цей email вже зайнятий.',
        });
      } else {
        setError('root', {
          type: 'server',
          message: 'Помилка реєстрації. Спробуйте ще раз.',
        });
      }
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Реєстрація</h2>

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
        {isSubmitting ? 'Зачекайте...' : 'Зареєструватися'}
      </button>
    </form>
  );
}
