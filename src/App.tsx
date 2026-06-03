import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ScrollToTop } from './components/ScrollToTop';

// Page Components
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

function App() {
  return (
    <ThemeProvider>
      <Router>
        {/* Scroll restoration on page transition */}
        <ScrollToTop />
        
        <div className="flex flex-col min-h-screen bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500">
          {/* Top Info Bar */}
          <TopBar />
          
          {/* Sticky Header Navigation */}
          <Navbar />
          
          {/* Page Routing */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              
              {/* Fallback routing to Home */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          
          {/* Premium Footer */}
          <Footer />
          
          {/* Floating WhatsApp Widget */}
          <WhatsAppButton />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
