import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";
import { useState } from "react";
function App() {
 const[showCart, setShowCart] = useState(false);
 const[searchTerm, setSearchTerm] = useState("");
  return (
    <div className="App">
    <Navbar setShowCart={setShowCart} />
      <AppRoutes />
      <Cart showCart={showCart} setShowCart={setShowCart} />
    </div>
  );
}

export default App;