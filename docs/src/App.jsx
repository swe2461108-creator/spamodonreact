import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { useAuth } from "./context/AuthContext";
import About from "./pages/About";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Products from "./pages/Products";
import Register from "./pages/Register";

// Админ хуудсыг нэвтрээгүй хэрэглэгчид харуулахгүй (демо; бодит хамгаалалт сервер дээр)
function RequireAdmin({ children }) {
    const { isAdmin } = useAuth();
    return isAdmin ? children : <Navigate to="/admin-login" replace />;
}

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="products" element={<Products />} />
                <Route path="cart" element={<Cart />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="admin-login" element={<AdminLogin />} />
            <Route path="admin" element={<RequireAdmin><Admin /></RequireAdmin>} />
        </Routes>
    );
}
