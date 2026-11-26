
import { useState } from 'react';
import {
  useGetPostsQuery,
  useGetMeQuery,
} from './api/baseApi';

import './App.css';
import Header from './components/Header';
import PostList from './components/PostList';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';


function App() {
  const { data, isLoading, isError } = useGetPostsQuery();
  const { data: user, isLoading: isUserLoading } = useGetMeQuery();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  return (
    <>
      <Header
        title="Форум"
        description="Форум, де обговорюють все завгодно"
      />

      <div className="layout">
        <main>
          {isUserLoading ? (<p>Перевірка авторизації...</p>) : user ? (
            <div className="user-info">
              Ви авторизовані як: <strong>{user.email}</strong>
            </div>) : (
            <>
              <div className="auth-switch">
                <button onClick={() => setAuthMode('login')}>
                  Авторизація
                </button>

                <button onClick={() => setAuthMode('register')}>
                  Реєстрація
                </button>
              </div>

              {authMode === 'login' ? (<LoginForm />) : (<RegisterForm />)}
            </>
          )}

          {isLoading && <p>Loading...</p>}
          {isError && <p>Loading error</p>}
          {data ? <PostList posts={data} /> : <p>Still no posts</p>}
        </main>
      </div>
    </>
  );
}

export default App;
