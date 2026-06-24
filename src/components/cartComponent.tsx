import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
// import useFetchCartData from "../hooks/useFetchCartData";
import RenderCart from "./renderCart";
import type { RootState } from "../store/AppStore";

const CartComponent = () => {
    // useFetchCartData();
    const cartItems = useSelector((state: RootState) => state.cart.cartItems);
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 10.00;
    const tax = subtotal * 0.05;
    const total = subtotal + shipping + tax;
    if (!cartItems || cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] bg-gray-50 px-4 text-center">
                <h2 className="text-2xl font-bold text-gray-700 mb-4">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Explore our products and find something you love!</p>
                <Link to="/" className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 py-8">

                <div className="flex-1 lg:h-[calc(100vh-140px)] lg:overflow-y-auto lg:pr-4 custom-scrollbar">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                        Shopping Cart ({cartItems.length})
                    </h1>
                    <RenderCart CartProducts={cartItems} />
                </div>

                <div className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0 mt-4 lg:mt-0">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:sticky lg:top-24">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                        <div className="space-y-4 text-gray-600 text-sm sm:text-base">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>${shipping.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax (5%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-200 pt-4 flex justify-between items-center text-gray-900 font-bold">
                                <span className="text-lg">Order Total</span>
                                <span className="text-xl">${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <Link to="/checkout" className="w-full mt-8 bg-black text-white py-4 rounded-lg hover:bg-gray-800 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl transform active:scale-[0.98] duration-200 block text-center">
                            Proceed to Checkout
                        </Link>
                        <div className="mt-6 text-center">
                            <Link to="/" className="text-sm text-gray-500 hover:text-black underline">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default CartComponent;