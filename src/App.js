import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Layout Components
import MainHeader from './components/MainHeader';
import Header from './components/Header';
import AdminHeader from './components/AdminHeader';
import Footer from './components/Footer';

// Public Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';


// User Pages
import UserDashboard from './pages/UserDashboard';
import Menu from './pages/Menu';
import ReservationPage from './pages/ReservationPage';
import OrderPage from './pages/OrderPage';
import PromotionPage from './pages/PromotionPage';


// Admin Pages
import AdminPage from './pages/AdminPage';
import AdminMenuPage from './components/AdminMenuPage';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminReservationsPage from './pages/AdminReservationsPage';
import AdminPromotionsPage from './pages/AdminPromotionsPage';



// Layout wrapper to handle dynamic header
function Layout({ children }) {
  const path = useLocation().pathname;

  let HeaderComponent = MainHeader;

  if (path.startsWith('/admin')) {
    HeaderComponent = AdminHeader;
  } else if (
    path.startsWith('/user') ||
    path === '/menu' ||
    path === '/reservations' ||
    path === '/order' ||
    path === '/promotions'
  ) {
    HeaderComponent = Header;
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <HeaderComponent />
      <main className="flex-grow-1">
        <div className="container py-4">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />


          {/* User Routes */}
          <Route path="/user" element={<UserDashboard />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservations" element={<ReservationPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/promotions" element={<PromotionPage />} />


          {/* Admin Routes */}
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/menu" element={<AdminMenuPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/admin/reservations" element={<AdminReservationsPage />} />
          <Route path="/admin/promotions" element={<AdminPromotionsPage />} />

        </Routes>
      </Layout>
    </Router>
  );
}

export default App;