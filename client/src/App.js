import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import ProductDetails from './pages/ProductDetails'
import Profile from './pages/Profile'
import AddProduct from './pages/AddProduct'
import MyProducts from './pages/MyProducts'
import MyOrders from './pages/MyOrders'
import EditProduct from './pages/EditProduct'
import CheckoutSuccess from './pages/CheckoutSuccess'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                        element={<Home />} />
        <Route path="/dashboard"               element={<Dashboard />} />
        <Route path="/profile"                 element={<Profile />} />
        <Route path="/add-product"             element={<AddProduct />} />
        <Route path="/my-products"             element={<MyProducts />} />
        <Route path="/my-orders"               element={<MyOrders />} />
        <Route path="/product/:productId"      element={<ProductDetails />} />
        <Route path="/edit-product/:productId" element={<EditProduct />} />
        <Route path="/checkout-success"        element={<CheckoutSuccess />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
