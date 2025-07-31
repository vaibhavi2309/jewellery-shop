import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About"
import Collections from "./components/Collections"
import Admin from "./components/Admin";
import StockManaging from "./components/StockManaging";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Offers from "./components/Offers";
import Contact from "./components/Contact";



function App() {
  return (
    
  <>    <Navbar/>
      <Routes>

        {/* User routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/offers" element={<Offers/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/collections" element={<Collections />} />

        {/* Admin routes (Hidden from user navigation) */}
        <Route path="/admin" element={<Admin />}>
          <Route path="stock" element={<StockManaging />} />
        </Route>

      </Routes>
      <Footer/>
    </>

  );
}

export default App;
