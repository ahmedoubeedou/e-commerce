import {createTheme , ThemeProvider} from "@mui/material/styles"
import Providers from "./context/Providers";
import LoginRegester from "./pages/auth/LoginRegester";
import Home from "./pages/product/Home";
import ProductPage from "./pages/product/ProductPage";
import { Routes, Route } from "react-router-dom";
const theme = createTheme(
{
typography:{
fontFamily:[
"Barlow"]
}
// palette:{ //apartire de cette carecteristique on peut donner un primer color pour les componenet de mui
// main: "0ff#00", // la primer color de votre site est "0ff#00" et tu peut utiliser cette color dans le Style example : style={{color:""0ff#00"}};
// } 
}
);
function App() {
  return (
    <>
    <ThemeProvider theme={theme}>
      <Providers>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/singlproduct/:id" element={<ProductPage />} />
          <Route path="/login" element={<LoginRegester />} />
        </Routes>
      </Providers>
      </ThemeProvider>
    </>
  );
}
export default App;
