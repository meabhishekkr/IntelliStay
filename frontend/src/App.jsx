// frontend/src/App.jsx

import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './components/Navbar';
import HotelList from './components/HotelList';
import HotelDetail from './components/HotelDetail';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import Register from './components/Register';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import ConfirmBooking from './components/confirmBooking';
import Receipt from './components/Receipt';
import MyBookings from './components/MyBookings';
import Home from './components/Home';

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
        <HotelList />
        <Footer/>
      </>
    ),
  },
  {
    path: "/hotel/:id",
    element: (
      <>
        <Navbar />
        <HotelDetail />
        <Footer/>
      </>
    ),
  },
  {
    path: "/login",
    element: (
      <>
        <Navbar />
        <Login />
        <Footer/>
      </>
    ),
  },
  {
    path: "/register",
    element: (
      <>
        <Navbar />
        <Register />
        <Footer/>
      </>
    ),
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <Navbar />
        <AdminPanel />
        <Footer/>
      </ProtectedRoute>
    ),
  },
  {
    path: "/my-bookings",
    element: (
      <>
        <Navbar />
        <MyBookings />
        <Footer />
      </>
    )
  },
  {
    path: "/confirm",
    element: (
      <>
        <Navbar />
        <ConfirmBooking />
        <Footer />
      </>
    )
  },
  {
    path: "/receipt",
    element: (
      <>
        <Navbar />
        <Receipt />
        <Footer />
      </>
    ),
  },
]);

function App() {
  return (
  <div>
    
    <RouterProvider router={router} />;
  </div>
  );
};

export default App;
