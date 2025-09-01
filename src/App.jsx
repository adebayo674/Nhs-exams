import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

export default function App() {
  return (
      <Router>
            <div className="flex flex-col min-h-screen">
                    <Navbar />
                            <main className="flex-grow p-4">
                                      <Routes>
                                                  <Route path="/" element={<Home />} />
                                                              <Route path="/products" element={<Products />} />
                                                                          <Route path="/cart" element={<Cart />} />
                                                                                    </Routes>
                                                                                            </main>
                                                                                                    <Footer />
                                                                                                          </div>
                                                                                                              </Router>
                                                                                                                );
                                                                                                                }