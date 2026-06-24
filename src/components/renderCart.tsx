import type { Product } from "../store/reduxSlices/productPage.tsx";
import RenderProduct from "./renderProducts.tsx";

interface ExtendedProduct extends Product {
    quantity: number;
}

interface CartProductProps {
    CartProducts: ExtendedProduct[];
}
const RenderCart = ({ CartProducts }: CartProductProps) => {
    return (
        <>
            {CartProducts.map((product) => (
                <RenderProduct key={product.id} FinalProduct={product} />
            ))}
        </>
    )
}
export default RenderCart;