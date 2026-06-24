import type { Product } from "../store/reduxSlices/productPage.tsx";
import { useEffect, useState } from "react";
import { Star, ShoppingCart, Heart, Truck, RotateCcw, ShieldCheck, Minus, Plus, User } from 'lucide-react';
import ProductCard from "./productCard.tsx";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/reduxSlices/CartSlice.tsx";
import { useSelector } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../store/reduxSlices/wishlistSlice.tsx";
import type { RootState } from "../store/AppStore.tsx";
import { useToast } from "../context/ToastContext.tsx";

const StarRating = ({ rating, count }: { rating: number; count?: number }) => {
    return (
        <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    size={16}
                    className={`${i < Math.round(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                />
            ))}
            {count !== undefined && <span className="text-sm text-gray-500 ml-2">({count} reviews)</span>}
        </div>
    );
};

const InfoCard = ({ productData }: { productData: Product }) => {

    const [selectedImage, setSelectedImage] = useState(productData.images[0]);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');
    const [simlilarProduct, setSmlilarProduct] = useState<Product[]>();
    const dispatch = useDispatch();
    const wishlistItems = useSelector((state: RootState) => state.wishlist.wishlistItems);
    const isWishlisted = wishlistItems.some((item) => item.id === productData.id);
    const { showToast } = useToast();

    const toggleWishlist = () => {
        if (isWishlisted) {
            dispatch(removeFromWishlist(productData.id));
            showToast("Removed from wishlist", "info");
        } else {
            dispatch(addToWishlist(productData));
            showToast("Added to wishlist", "success");
        }
    };

    const addProduct = () => {
        dispatch(addToCart({
            ...productData,
            quantity: quantity,
        }));
        showToast("Added to cart", "success");
    }

    useEffect(() => {
        const fetchSimilarProducts = async (i: string) => {
            const res = await fetch("https://dummyjson.com/products/category/" + i);
            const data = await res.json();
            setSmlilarProduct(data.products)
        }
        fetchSimilarProducts(productData.category)

    }, [productData.category]);

    useEffect(() => {
        setSelectedImage(productData.images[0]);
    }, [productData]);

    const originalPrice = (productData.price / (1 - productData.discountPercentage / 100)).toFixed(2);

    return (
        <>
            <div className="min-h-screen px-0 sm:px-6 lg:px-8 font-sans py-0 sm:py-8">
                <div className="max-w-7xl mx-auto bg-white rounded-none sm:rounded-2xl shadow-sm overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 sm:gap-8 lg:gap-12 p-0 sm:p-6 lg:p-12">

                        <div className="imgContainer flex flex-col gap-6">
                            <div
                                className="aspect-square bg-gray-100 rounded-none sm:rounded-xl overflow-hidden border-b sm:border border-gray-200 flex items-center justify-center relative group">
                                <img
                                    src={selectedImage}
                                    alt={productData.title}
                                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide px-4 sm:px-0">
                                {productData.images.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(img)}
                                        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg border-2 flex-shrink-0 overflow-hidden cursor-pointer transition-all
                                        ${selectedImage === img ? 'border-indigo-600 ring-2 ring-indigo-100' : 'border-transparent hover:border-gray-300 bg-gray-50'}`}
                                    >
                                        <img src={img} alt="Thumbnail" className="w-full h-full object-cover mix-blend-multiply" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="prodctDetiles flex flex-col p-6 sm:p-0">
                            <h1 className="mb-2 text-indigo-600 font-bold uppercase tracking-wider text-xs">
                                {productData.brand}
                            </h1>
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                                {productData.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                <StarRating rating={productData.rating} count={productData.reviews.length} />
                                <span className={`px-2 py-0.5 rounded text-xs font-medium ${productData.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {productData.availabilityStatus}
                                </span>
                            </div>

                            <div className="flex items-baseline gap-4 mb-6">
                                <span className="text-3xl font-bold text-gray-900">${productData.price}</span>
                                <span className="text-sm text-gray-400 line-through">${originalPrice}</span>
                                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                                    {productData.discountPercentage}% OFF
                                </span>
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-8 text-sm sm:text-base">
                                {productData.description}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                    <Truck size={20} className="text-indigo-500 flex-shrink-0" />
                                    <span>{productData.shippingInformation}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                    <RotateCcw size={20} className="text-indigo-500 flex-shrink-0" />
                                    <span>{productData.returnPolicy}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg sm:col-span-2">
                                    <ShieldCheck size={20} className="text-indigo-500 flex-shrink-0" />
                                    <span>{productData.warrantyInformation}</span>
                                </div>
                            </div>

                            <hr className="border-gray-100 mb-8" />

                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <div className="flex items-center border border-gray-300 rounded-lg w-fit self-start sm:self-auto">
                                    <button
                                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                        className="p-3 hover:bg-gray-50 text-gray-600 cursor-pointer transition-colors"
                                    >
                                        <Minus size={16} />
                                    </button>

                                    <span className="w-12 text-center font-medium">{quantity}</span>

                                    <button
                                        onClick={() => setQuantity(q => q + 1)}
                                        className="p-3 hover:bg-gray-50 text-gray-600 cursor-pointer transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <button
                                    onClick={addProduct}
                                    className="flex-1 bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer">
                                    <ShoppingCart size={20} />
                                    Add to Cart
                                </button>

                                <button
                                    onClick={toggleWishlist}
                                    className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors self-start sm:self-auto"
                                >
                                    <Heart size={20} className={isWishlisted ? "fill-red-500 text-red-500" : ""} />
                                </button>
                            </div>

                            <p className="text-xs text-gray-400">Min. Order
                                Quantity: {productData.minimumOrderQuantity} units</p>
                        </div>
                    </div>

                    <div className="border-t border-gray-200">
                        <div className="flex border-b border-gray-200 overflow-x-auto">
                            <button
                                onClick={() => setActiveTab('details')}
                                className={`px-6 sm:px-8 py-4 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${activeTab === 'details' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                Product Details
                            </button>
                            <button
                                onClick={() => setActiveTab('reviews')}
                                className={`px-6 sm:px-8 py-4 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${activeTab === 'reviews' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                Reviews ({productData.reviews.length})
                            </button>
                        </div>

                        <div className="p-6 lg:p-12 bg-gray-50/50">
                            {activeTab === 'details' ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="font-bold text-gray-900 mb-4">Specifications</h3>
                                        <dl className="space-y-3 text-sm">
                                            <div className="flex justify-between border-b border-gray-200 pb-2">
                                                <dt className="text-gray-500">SKU</dt>
                                                <dd className="font-medium text-gray-900">{productData.sku}</dd>
                                            </div>
                                            <div className="flex justify-between border-b border-gray-200 pb-2">
                                                <dt className="text-gray-500">Weight</dt>
                                                <dd className="font-medium text-gray-900">{productData.weight}oz</dd>
                                            </div>
                                            <div className="flex justify-between border-b border-gray-200 pb-2">
                                                <dt className="text-gray-500">Dimensions</dt>
                                                <dd className="font-medium text-gray-900">
                                                    {productData.dimensions.width} x {productData.dimensions.height} x {productData.dimensions.depth} cm
                                                </dd>
                                            </div>
                                        </dl>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 mb-4">Tags</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {productData.tags.map(tag => (
                                                <span key={tag}
                                                    className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-600 capitalize">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6 max-w-3xl">
                                    {productData.reviews.map((review, idx) => (
                                        <div key={idx}
                                            className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div
                                                        className="w-8 h-8  mb-1 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                                                        <User size={20} />
                                                    </div>
                                                    <span
                                                        className="font-medium text-gray-900">{review.reviewerName}</span>
                                                </div>
                                                <span className="text-xs text-gray-400">
                                                    {new Date(review.date).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <StarRating rating={review.rating} />
                                            <p className="mt-3 text-gray-600 text-sm">"{review.comment}"</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-16">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Products</h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-6">
                    {simlilarProduct && simlilarProduct.map((i) =>
                        <ProductCard key={i.id} productInfo={i} />
                    )}
                </div>
            </div>
        </>
    )
}
export default InfoCard;