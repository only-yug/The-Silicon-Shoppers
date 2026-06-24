import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { openLoginModal } from "../store/reduxSlices/authSlice";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X, ShoppingCart } from "lucide-react";
import type { RootState } from "../store/AppStore.tsx";

interface Category {
    slug: string;
    name: string;
    url: string;
}

interface Props {
    categories: Category[];
}

const Navbar = ({ categories }: Props) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const cartInfo = useSelector((store: RootState) => store.cart.cartItems);
    const cartCount = cartInfo.length;
    const dispatch = useDispatch();

    return (
        <nav className="w-full shadow-sm sticky top-0 z-50 bg-white/70 backdrop-blur-md">
            <div className="w-full mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-xl sm:text-3xl font-bold text-gray-900 truncate max-w-[200px] sm:max-w-none">
                            The Silicon Shoppers
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link className="text-lg font-medium text-gray-700 hover:text-black hover:shadow-[0px_3px_0px_0px_rgba(0,0,0,1)] transition-all" to="/">
                            Home
                        </Link>

                        <div className="group relative">
                            <button className="flex items-center gap-1 text-lg font-medium text-gray-700 hover:text-black hover:shadow-[0px_3px_0px_0px_rgba(0,0,0,1)] transition-all">
                                Categories
                                <ChevronDown className="transition-transform duration-200 group-hover:rotate-180" size={16} />
                            </button>

                            <div className="hidden group-hover:block absolute top-full right-[-100px] pt-4 z-50">
                                <div className="w-[600px] lg:w-[800px] bg-white border border-gray-200 rounded-xl shadow-2xl p-6">
                                    <div className="grid grid-cols-3 lg:grid-cols-4 gap-4">
                                        {categories.map((p: Category) => (
                                            <Link
                                                key={p.slug}
                                                className="block px-3 py-2 text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                                                to={`/products/${p.slug}`}
                                            >
                                                {p.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Search Input */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.currentTarget);
                                const query = formData.get("q") as string;
                                if (query.trim()) {
                                    window.location.href = `/search?q=${encodeURIComponent(query)}`;
                                }
                            }}
                            className="relative hidden xl:block"
                        >
                            <input
                                type="text"
                                name="q"
                                placeholder="Search products..."
                                className="px-4 py-2 pl-10 border border-gray-300 rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                            />
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </form>

                        <Link className="text-lg font-medium text-gray-700 hover:text-black hover:shadow-[0px_3px_0px_0px_rgba(0,0,0,1)] transition-all" to="/cart">
                            Cart ({cartCount})
                        </Link>

                        <Link className="text-lg font-medium text-gray-700 hover:text-black hover:shadow-[0px_3px_0px_0px_rgba(0,0,0,1)] transition-all" to="/wishlist">
                            Wishlist
                        </Link>

                        <button
                            className="px-5 py-2 text-lg font-medium border-2 border-black rounded-md shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-200 cursor-pointer"
                            onClick={() => dispatch(openLoginModal())}
                        >
                            Log In
                        </button>
                    </div>
                    <div className="md:hidden flex items-center gap-2">
                        <Link to="/cart" className="p-2 text-gray-700 hover:text-black relative">
                            <ShoppingCart size={24} />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full transform translate-x-1/4 -translate-y-1/4">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-black focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>


            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg h-[calc(100vh-80px)] overflow-y-auto">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <Link
                            to="/"
                            className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Home
                        </Link>

                        <div className="px-3 py-2">
                            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Categories</p>
                            <div className="grid grid-cols-2 gap-2">
                                {categories.map((p: Category) => (
                                    <Link
                                        key={p.slug}
                                        to={`/products/${p.slug}`}
                                        className="text-sm text-gray-600 hover:text-indigo-600 truncate py-1 block"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {p.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link
                            to="/cart"
                            className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Cart ({cartCount})
                        </Link>

                        <Link
                            to="/wishlist"
                            className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Wishlist
                        </Link>

                        <button
                            className="w-full mt-4 px-5 py-3 text-center text-base font-medium border-2 border-black rounded-md shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all cursor-pointer"
                            onClick={() => {
                                dispatch(openLoginModal());
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            Log In
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;