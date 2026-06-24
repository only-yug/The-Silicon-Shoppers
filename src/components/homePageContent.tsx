import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { incrementSkip } from "../store/reduxSlices/productSlice";
import type { RootState } from "../store/AppStore";
import useFetchProductInfo from "../hooks/usefetchProductInfo.tsx";
import ProductCard from "./productCard.tsx";
import ShimmerCard from "./ShimmerCard.tsx";

const InfiniteProductList = () => {
    const dispatch = useDispatch();
    const { products, total, loading } = useSelector((state: RootState) => state.products);
    useFetchProductInfo();

    const handleScroll = () => {
        // Increased buffer to 500px to trigger loading earlier on mobile
        const buffer = 500;
        if (window.innerHeight + document.documentElement.scrollTop + buffer >= document.documentElement.scrollHeight) {
            if (!loading && products.length < total) {
                dispatch(incrementSkip());
            }
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, products, total]);

    return (
        <div className="p-2 sm:p-4">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} productInfo={product} />
                ))}
            </div>

            {loading &&
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-6 mt-6">
                    {Array(10).fill(0).map((_, index) => (
                        <ShimmerCard key={index} />))}
                </div>}

            {!loading && products.length >= total && products.length > 0 && (
                <p className="text-center mt-8 mb-4 text-gray-500 font-medium">You have reached the end!</p>
            )}
        </div>
    );
};

export default InfiniteProductList;