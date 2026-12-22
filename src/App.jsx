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
import UsersPage from './pages/UsersPage';
import UserDetailsPage from './pages/UserDetailsPage';
import TasksPage from './pages/TasksPage';
import PatternsPage from './pages/PatternsPage';
import FormBuilderPage from './pages/FormBuilderPage';
import NotFoundPage from './pages/NotFoundPage';
import Lab9Page from './pages/Lab9Page';

export default function App({ Router = BrowserRouter, routerProps = {} }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavoritesProvider>
          <CartProvider>
            <Router {...routerProps}>
              <PurchaseProvider>
                <Routes>
                  <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/lab9" element={<Lab9Page />} />
                    <Route path="/movie/:id" element={<MoviePage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/:id" element={<ProductDetailsPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/users" element={<UsersPage />} />
                    <Route path="/users/:id" element={<UserDetailsPage />} />
                    <Route path="/tasks" element={<TasksPage />} />
                    <Route path="/patterns" element={<PatternsPage />} />
                    <Route path="/form-builder" element={<FormBuilderPage />} />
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