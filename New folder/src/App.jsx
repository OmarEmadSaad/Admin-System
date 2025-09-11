import { Routes, Route } from "react-router-dom";
import Header from "./components/Layout/Header";
import NotFound from "./NotFound";
import AdminLayout from "./components/admin/AdminLayout";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";
import Forbidden from "./components/Auth/Forbidden";
import Login from "./components/Auth/Login";
import Dashbord from "./components/admin/Dashbord";
import SearchPage from "./components/page/SearchPage";
import EditProduct from "./components/admin/product/EditeProduct";
import AddProduct from "./components/admin/product/AddProduct";

const App = () => (
  <div>
    <Header />
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/forbidden" element={<Forbidden />} />
      <Route path="/search" element={<SearchPage />} />

      <Route path="/admin/*" element={<ProtectedAdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="dashbord" element={<Dashbord />} />
          <Route path="products/:id" element={<EditProduct />} />
          <Route path="add-product" element={<AddProduct />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </div>
);

export default App;
