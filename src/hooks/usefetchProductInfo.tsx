import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/AppStore";
import { appendProducts, setLoading } from "../store/reduxSlices/productSlice";
import type {Product} from "../model.tsx";

const useFetchProductInfo = () => {
    const dispatch = useDispatch();
    const { skip, limit, loading, products, total } = useSelector((state: RootState) => state.products);

    useEffect(() => {
        if (loading || (total > 0 && products.length >= total) || products.length > skip) return;

        const getProductInfo = async () => {
            dispatch(setLoading(true));
            try {
                const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
                const data = await res.json();

                const mappedProducts: Product[] = data.products.map((item: Product) => ({
                    id: item.id,
                    title: item.title,
                    price: item.price,
                    brand: item.brand,
                    thumbnail: item.thumbnail
                }));

                dispatch(appendProducts({
                    products: mappedProducts,
                    total: data.total
                }));

            } catch (error) {
                console.error("Error fetching products:", error);
                dispatch(setLoading(false));
            }
        };

        getProductInfo();
    }, [skip, limit, dispatch, products.length, total]);
   };

export default useFetchProductInfo;