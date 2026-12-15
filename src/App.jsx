import Providers from "./context/Providers";
import LoginRegester from "./pages/auth/LoginRegester";
import Home from "./pages/product/Home";
import ProductPage from "./pages/product/ProductPage";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <Providers>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/singlproduct/:id" element={<ProductPage />} />
          <Route path="/login" element={<LoginRegester />} />
        </Routes>
      </Providers>
    </>
  );
}
export default App;
