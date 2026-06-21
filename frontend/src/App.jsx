import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AccessDeniedPage from './pages/AccessDeniedPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage';
import ResourcePage from './pages/ResourcePage';
import UsersPage from './pages/UsersPage';
import ProtectedRoute from './routes/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="cars" element={<ResourcePage resource="cars" />} />
          <Route path="motorcycles" element={<ResourcePage resource="motorcycles" />} />
          <Route path="clothing-brands" element={<ResourcePage resource="clothing-brands" />} />
          <Route path="access-denied" element={<AccessDeniedPage />} />
          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="users" element={<UsersPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
