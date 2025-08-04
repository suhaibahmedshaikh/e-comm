import { Route, Routes } from "react-router";
import AuthLayout from "./components/auth/layout";
import Login from "./pages/auth/login";
import Signup from "./pages/auth/signup";
import AdminLayout from "./components/admin/layout";
import AdminDashboard from "./pages/admin/dashboard";
import AdminProducts from "./pages/admin/products";
import AdminOrders from "./pages/admin/order";
import ShopLayout from "./components/shop/layout";
import ShopHome from "./pages/shop/home";
import ShopListing from "./pages/shop/listing";
import ShopCheckout from "./pages/shop/checkout";
import ShopAccount from "./pages/shop/account";
import NotFound from "./pages/not-found";

function App() {
  return (
    <>
      <div className="flex flex-col overflow-hidden bg-white">
        <Routes>
          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
          </Route>

          <Route path="/shop" element={<ShopLayout />}>
            <Route path="home" element={<ShopHome />} />
            <Route path="products" element={<ShopListing />} />
            <Route path="checkout" element={<ShopCheckout />} />
            <Route path="account" element={<ShopAccount />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
