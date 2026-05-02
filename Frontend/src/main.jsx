import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './landing_Page/home/HomePage';
import SignupPage from './landing_Page/singup/SignupPage';
import AboutPage from './landing_Page/about/AboutPage';
import ProductPage from './landing_Page/products/ProductPage';
import PricingPage from './landing_Page/pricing/PricingPage';
import SupportPage from './landing_Page/support/SupportPage'; 
import NotFound from './NotFound';


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/signup" element={<SignupPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/product" element={<ProductPage/>} />
    <Route path="/pricing" element={<PricingPage />} />
    <Route path="/support" element={<SupportPage />} />  
    <Route path="*" element={<NotFound />} />
  </Routes>
  </BrowserRouter>
)
