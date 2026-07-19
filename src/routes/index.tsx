import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Games from '../pages/Games';
import About from '../pages/About';
import NotFound from '../pages/NotFound';
import ExplodingKittensGamePage from '../games/exploding-kittens/pages/GamePage';
import ProtectedRoute from './ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="games" element={<Games />} />
        <Route path="about" element={<About />} />
        <Route 
          path="games/exploding-kittens" 
          element={
            <ProtectedRoute>
              <ExplodingKittensGamePage />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
