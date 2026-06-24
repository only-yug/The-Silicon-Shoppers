import { createBrowserRouter } from "react-router-dom"
import Layout from "../components/layout.tsx";
import Home from "../pages/home.tsx";
import ProductPage from "../pages/productPage.tsx";
import LoginPage from "../pages/login.tsx";
import CartPage from "../pages/cart.tsx";
import WishlistPage from "../components/WishlistPage.tsx";
import CategoryPage from "../pages/CategoryPage.tsx";
import SearchPage from "../pages/SearchPage.tsx";
import CheckoutPage from "../pages/CheckoutPage.tsx";

const router = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    children: [
        { index: true, element: <Home /> },
        { path: "login", element: <LoginPage /> }
    ]
}, {
    path: "/product",
    element: <Layout />,
    children: [
        { path: ":id", element: <ProductPage /> },
    ]
}, {
    path: "/cart",
    element: <Layout />,
    children: [
        { index: true, element: <CartPage /> },
    ]
}, {
    path: "/wishlist",
    element: <Layout />,
    children: [
        { index: true, element: <WishlistPage /> },
    ]
}, {
    path: "/products",
    element: <Layout />,
    children: [
        { path: ":category", element: <CategoryPage /> }
    ]
}, {
    path: "/search",
    element: <Layout />,
    children: [
        { index: true, element: <SearchPage /> }
    ]
}, {
    path: "/checkout",
    element: <Layout />,
    children: [
        { index: true, element: <CheckoutPage /> }
    ]
}
])

export default router