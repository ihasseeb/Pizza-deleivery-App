// src/ui/Home.jsx
import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import Button from './Button';

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4 text-center">
      <div className="relative z-10 max-w-2xl p-8 bg-white/80 rounded-2xl shadow-xl backdrop-blur-sm animate-fadeIn">
        <h1 className="mb-8 text-3xl font-bold md:text-5xl leading-snug text-gray-900">
          The best pizza.
          <br />
          <span className="text-yellow-600 font-extrabold">
            Straight out of the oven, straight to you.
          </span>
        </h1>

        {username ? (
          <Button to="/menu" type="primary">
            Continue ordering, {username}
          </Button>
        ) : (
          <CreateUser />
        )}
      </div>
    </div>
  );
}

export default Home;
