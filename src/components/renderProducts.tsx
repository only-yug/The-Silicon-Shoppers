import { useDispatch } from "react-redux";
import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    type CartItem
} from "../store/reduxSlices/CartSlice";

interface CartProductProps {
    FinalProduct: CartItem;
}

const RenderProduct = ({ FinalProduct }: CartProductProps) => {
    const dispatch = useDispatch();

    if (!FinalProduct) return null;

    const totalItemPrice = (FinalProduct.price * FinalProduct.quantity).toFixed(2);

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 my-4 sm:my-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 gap-4 sm:gap-6">

            <div className="flex items-center gap-4 sm:gap-8 w-full sm:w-3/5">
                <div className="w-24 h-24 sm:w-48 sm:h-48 flex-shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                    <img
                        src={FinalProduct.thumbnail}
                        alt={FinalProduct.title}
                        className="h-full w-full object-cover object-center"
                    />
                </div>
                <div className="flex flex-col space-y-1 sm:space-y-2 flex-grow">
                    <h3 className="text-lg sm:text-2xl font-bold text-gray-900 leading-tight line-clamp-2">{FinalProduct.title}</h3>
                    <p className="text-sm sm:text-base text-gray-500 capitalize">{FinalProduct.category}</p>
                    <p className="text-xs sm:text-sm text-gray-600">Unit Price: <span className="font-semibold text-gray-900">${FinalProduct.price}</span></p>
                </div>
            </div>

            <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4 sm:gap-6 mt-2 sm:mt-0">
                <div className="flex items-center gap-3 sm:gap-4 bg-gray-50 p-1.5 sm:p-2 rounded-lg">
                    <button
                        onClick={() => dispatch(decreaseQuantity(FinalProduct.id))}
                        className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-100 font-bold text-lg sm:text-xl transition-colors"
                        disabled={FinalProduct.quantity <= 1}
                    >
                        -
                    </button>

                    <span className="text-lg sm:text-xl font-semibold min-w-[24px] sm:min-w-[30px] text-center">
                        {FinalProduct.quantity}
                    </span>

                    <button
                        onClick={() => dispatch(increaseQuantity(FinalProduct.id))}
                        className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-100 font-bold text-lg sm:text-xl transition-colors"
                    >
                        +
                    </button>
                </div>

                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:h-48 sm:py-2 w-auto sm:w-1/5 gap-4 sm:gap-0">
                    <p className="text-xl sm:text-3xl font-extrabold text-gray-900">${totalItemPrice}</p>

                    <button
                        onClick={() => dispatch(removeFromCart(FinalProduct.id))}
                        className="text-red-500 hover:text-red-700 font-medium text-sm sm:text-lg transition-colors"
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RenderProduct;