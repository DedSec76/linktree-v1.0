
import { ProductCard } from "./ProductCard";

const products = [
    {
        imageSrc: "/src/assets/ProductStore/imageProduct.webp",
        title: "The Pistakio Hat",
        price: 33
    },
    {
        imageSrc: "/src/assets/ProductStore/imageProduct2.webp",
        title: 'The "Creamy & Crunchy" Duo',
        price: 30
    },
    {
        imageSrc: "/src/assets/ProductStore/imageProduct3.webp",
        title: 'Crunchy Pistachio Spread',
        price: 15
    },
    {
        imageSrc: "/src/assets/ProductStore/imageProduct4.webp",
        title: 'Creamy Pistachio Spread',
        price: 15
    }
]
export const LinkGridShop = () => {
    return (
        <section data-section="shop"
                 className="px-4 grid grid-cols-2 gap-2">
            {products.map(product => (
                <ProductCard key={product.imageSrc} product={product} />
            ))}
            
        </section>
    )
}