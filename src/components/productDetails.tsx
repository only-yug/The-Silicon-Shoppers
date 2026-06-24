import {useParams} from "react-router-dom";
import useSingleProductDetails from "../hooks/useSingleProductDetails"
import InfoCard from "../components/InfoCard";
import {useSelector} from "react-redux";
import { type RootState} from "../store/AppStore.tsx";
const ProductPageContent= ()=> {
    const {id}=useParams();
    useSingleProductDetails(id);

    const Data=useSelector((store:RootState)=>store.currentPage.currentProduct)
    console.log(Data)
    if(!Data){
        return "Loding....!"
    }

    return (
        <>
            <InfoCard key={Data.id} productData={Data} />
        </>
    )
}
export default ProductPageContent