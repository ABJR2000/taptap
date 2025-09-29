import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import EntrepreneurList from "../pages/EntrepreneurList";
import EntrepreneurProfile from "../pages/EntrepreneurProfile";
import Registro from "../pages/Registro";
import Login from "../pages/Login";
import AddProduct from "../pages/AddProduct";
import MisProductos from "../pages/MisProductos";
import ProductosEmprendedor from "../pages/ProductosEmprendedor";


const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/emprendedores" element={<EntrepreneurList />} />
        <Route path="/emprendedores/:id" element={<EntrepreneurProfile />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/mis-productos" element={<MisProductos />} />
        <Route path="/productos/:id" element={<ProductosEmprendedor />} />

      </Routes>
    </Router>
  );
};

export default AppRoutes;
