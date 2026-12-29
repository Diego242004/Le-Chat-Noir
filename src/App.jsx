import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { QuoteProvider } from './context/QuoteContext';
import EventosLayout from './layouts/EventosLayout';
import Home from './pages/Home';
import Cafeteria from './pages/Cafeteria';
import Eventos from './pages/Eventos';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <QuoteProvider>
          <Routes>
            {/* Landing Page Split Screen (Selector de sección) */}
            <Route path="/" element={<Home />} />

            {/* Página original de Cafetería */}
            <Route path="/cafeteria" element={<Cafeteria />} />

            {/* Sección Eventos y Catering */}
            <Route path="/eventos" element={<EventosLayout />}>
              <Route index element={<Eventos />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </QuoteProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
