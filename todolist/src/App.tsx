import { useEffect, useState } from 'react';
import CloudsBackground from './components/CloudsBackground';
import RainbowRiver from './components/RainbowRiver';
import { ToastContainer } from './components/Toast';
import TodoInput from './components/TodoInput';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';

export default function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  if (isMobile) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="card-candy max-w-md text-center">
          <div className="text-6xl mb-4">💻</div>
          <h2 className="text-2xl font-bold text-candy-pink mb-3">
            Это приложение создано для ПК
          </h2>
          <p className="text-gray-600">
            Откройте страницу на компьютере для полноценного использования.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <CloudsBackground />
      <RainbowRiver />
      <ToastContainer />

      <div className="min-h-screen flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-4xl">
          <header className="text-center mb-12">
            <h1 className="text-6xl font-bold text-gradient-candy mb-4 drop-shadow-lg">
              Сладкий список дел
            </h1>
            <p className="text-xl text-candy-pink/80">
              Управляйте задачами в мультяшной атмосфере ✨
            </p>
          </header>

          <main className="card-candy">
            <TodoInput />
            <TodoFilters />
            <TodoList />
          </main>

          <footer className="text-center mt-8 text-candy-pink/60">
            <p>Данные хранятся только в памяти и исчезнут при обновлении страницы</p>
          </footer>
        </div>
      </div>
    </>
  );
}
