import { Link } from "react-router-dom";
import type { Product } from "../model.tsx";
import { Minus, Plus, Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../store/reduxSlices/wishlistSlice.tsx";
import type { RootState } from "../store/AppStore.tsx";
import { useToast } from "../context/ToastContext.tsx";

interface ProductCardProps {
    productInfo: Product;
}
const ProductCard = ({ productInfo }: ProductCardProps) => {
    const { price, title, thumbnail, brand, id } = productInfo;
    const dispatch = useDispatch();
    const wishlistItems = useSelector((state: RootState) => state.wishlist.wishlistItems);
    const isWishlisted = wishlistItems.some((item) => item.id === id);
    const { showToast } = useToast();

    const toggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating to product page
        if (isWishlisted) {
            dispatch(removeFromWishlist(id));
            showToast("Removed from wishlist", "info");
        } else {
            dispatch(addToWishlist(productInfo));
            showToast("Added to wishlist", "success");
        }
    };

    return (
        <div className="group w-full h-full bg-white rounded-xl sm:rounded-3xl shadow-sm sm:shadow-md overflow-hidden hover:shadow-lg sm:hover:shadow-2xl sm:hover:-translate-y-1 transition-all duration-300 ease-in-out flex flex-col relative">
            <button
                onClick={toggleWishlist}
                className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-all duration-200 group/heart"
            >
                <Heart
                    size={20}
                    className={`transition-colors duration-200 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600 group-hover/heart:text-red-500"}`}
                />
            </button>

            <div className="relative h-32 sm:h-64 overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={thumbnail}
                    alt={title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="p-3 sm:p-5 flex flex-col flex-grow gap-2 sm:gap-4">

                <div>
                    <p className={"text-[10px] sm:text-sm text-gray-500 mb-0.5 sm:mb-1 truncate"}> {brand}</p>
                    <h3 className="font-bold text-sm sm:text-lg text-gray-800 leading-tight line-clamp-2 mb-1 sm:mb-2 h-9 sm:h-12" title={title}>
                        {title}
                    </h3>
                    <p className="text-base sm:text-xl font-extrabold text-black">
                        ${price}
                    </p>
                </div>

                <div className="mt-auto flex gap-2">

                    <div className="hidden sm:flex items-center border border-gray-300 rounded-lg w-fit">
                        <button
                            // onClick={() =>}
                            className="p-2 hover:bg-gray-50 text-gray-600 cursor-pointer"
                        >
                            <Minus size={16} />
                        </button>


                        <span className="w-5 text-center font-medium text-sm">{1}</span>


                        <button
                            // onClick={() => setQuantity(q => q + 1)}
                            className="p-2 hover:bg-gray-50 text-gray-600 cursor-pointer"
                        >
                            <Plus size={16} />
                        </button>
                    </div>


                    <Link
                        to={`/product/${productInfo.id}`}
                        className="w-full block text-center py-2 sm:py-3 bg-black text-white text-xs sm:text-base font-semibold rounded-lg sm:rounded-xl hover:bg-gray-800 hover:shadow-lg active:scale-[0.98] transition-all duration-200"
                    >
                        Buy Now
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default ProductCard;