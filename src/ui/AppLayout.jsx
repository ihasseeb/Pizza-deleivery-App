// src/ui/AppLayout.jsx
import Header from './Header';
import Loader from './Loader';
import CartOverview from '../features/cart/CartOverview';
import { Outlet, useNavigation } from 'react-router-dom';

function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto] bg-stone-50">
      {/* Loader at top if fetching */}
      {isLoading && <Loader />}

      {/* Top Header */}
      <Header />

      {/* Main content scrollable area */}
      <div className="overflow-y-auto">
        <main className="mx-auto max-w-3xl px-4 py-6">
          <Outlet />
        </main>
      </div>

      {/* Cart summary footer */}
      <CartOverview />
    </div>
  );
}

export default AppLayout;
