import {useEffect} from "react";
import { useDispatch } from "react-redux";
import {setCurrentProduct} from "../store/reduxSlices/productPage"

const useSingleProductDetails = (productId: string | undefined)=>{
const dispatch = useDispatch();
    useEffect(()=>{
        const getProductInfo = async () => {
            const res=await fetch("https://dummyjson.com/products/"+productId);
            const productDetails=await res.json()
            dispatch(setCurrentProduct(productDetails))

        }
        getProductInfo()
    },[productId])
}
export default useSingleProductDetails;