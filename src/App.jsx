import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/routes/ProtectedRoute';

import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { PurchaseProvider } from './context/PurchaseContext';
import { CartProvider } from './context/CartContext';

import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import MoviePage from './pages/MoviePage';
import FavoritesPage from './pages/FavoritesPage';
import ProfilePage, { ProfileOverview, ProfileOrders, ProfileSettings } from './pages/ProfilePage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import RegisterPage from './pages/RegisterPage';
import ProductsPage from './pages/ProductsPage';
import NotFoundPage from './pages/NotFoundPage';
import HooksDemoPage from './pages/HooksDemoPage';

// Настройки новой версии роутера: убирают предупреждения в консоли
const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

export default function App({ Router = BrowserRouter, routerProps = {} }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavoritesProvider>
          <CartProvider>
            <Router future={routerFuture} {...routerProps}>
              <PurchaseProvider>
                <Routes>
                  <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/hooks-demo" element={<HooksDemoPage />} />
                    <Route path="/movie/:id" element={<MoviePage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/:id" element={<ProductDetailsPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route
                      path="/profile"
                      element={
                        <ProtectedRoute>
                          <ProfilePage />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<ProfileOverview />} />
                      <Route path="orders" element={<ProfileOrders />} />
                      <Route path="settings" element={<ProfileSettings />} />
                    </Route>
                    <Route path="/404" element={<NotFoundPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                </Routes>
              </PurchaseProvider>
            </Router>
          </CartProvider>
        </FavoritesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}