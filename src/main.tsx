import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Agentation } from 'agentation';
import './index.css';
import Home from './pages/Home';
import DivisionDetail from './pages/DivisionDetail';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <div className="font-sans antialiased">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/divisions/:slug" element={<DivisionDetail />} />
                    {/* Catch-all → redirect home */}
                    <Route path="*" element={<Home />} />
                </Routes>
            </BrowserRouter>
        </div>
        {import.meta.env.DEV && <Agentation />}
    </StrictMode>
);
