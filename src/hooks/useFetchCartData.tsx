// import { useSelector } from "react-redux";
// import type { RootState } from "../store/AppStore.tsx";
// import { useState, useEffect } from "react";
//
// const useFetchCartData = () => {
//     const [finalData, setFinalData] = useState<any[]>([]);
//     const cartInfo = useSelector((store: RootState) => store.cart.Cart);
//
//     useEffect(() => {
//         const fetchAllProducts = async () => {
//             const fetchPromises = cartInfo.map(async (cartItem) => {
//                 const res = await fetch("https://dummyjson.com/products/" + cartItem.id);
//                 const productDetails = await res.json();
//                 // Merge API data with the quantity from your Redux store
//                 return { ...productDetails, quantity: cartItem.quantity };
//             });
//
//             const results = await Promise.all(fetchPromises);
//             setFinalData(results);
//         };
//
//         if (cartInfo.length > 0) {
//             fetchAllProducts();
//         } else {
//             setFinalData([]);
//         }
//
//     }, [cartInfo]);
//
//     return finalData;
// }
//
// export default useFetchCartData;

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/AppStore";
import { setCartItems, type CartItem } from "../store/reduxSlices/CartSlice";

const useFetchCartData = () => {
    const dispatch = useDispatch();

    const cartItems = useSelector((store: RootState) => store.cart.cartItems);

    useEffect(() => {
        const fetchMissingDetails = async () => {

            const itemsToFetch = cartItems.filter(item => !item.title);

            if (itemsToFetch.length === 0) return;

            const fetchPromises = itemsToFetch.map(async (item) => {
                try {
                    const res = await fetch(`https://dummyjson.com/products/${item.id}`);
                    const productDetails = await res.json();

                    return {
                        ...productDetails,
                        quantity: item.quantity
                    } as CartItem;
                } catch (error) {
                    console.error(`Failed to fetch product ${item.id}`, error);
                    return null;
                }
            });

            const results = await Promise.all(fetchPromises);

            // 3. Filter out any failed fetches (nulls)
            const validResults = results.filter((item): item is CartItem => item !== null);

            // 4. Merge new details with existing complete items to keep the cart state intact
            const completeCart = cartItems.map(existingItem => {
                const fetchedDetail = validResults.find(f => f.id === existingItem.id);
                return fetchedDetail || existingItem;
            });

            // 5. Update Redux (This will trigger the UI update)
            dispatch(setCartItems(completeCart));
        };

        fetchMissingDetails();

        // Only run if cartItems length changes or IDs change to avoid loops
    }, [cartItems.length, dispatch]);
};

export default useFetchCartData;