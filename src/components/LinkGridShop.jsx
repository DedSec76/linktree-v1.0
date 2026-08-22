
import { ProductCard } from "./ProductCard";

const products = [
    {
        imageSrc: "/assets/ProductStore/imageProduct.webp",
        title: "The Pistakio Hat",
        price: 33
    },
    {
        imageSrc: "/assets/ProductStore/imageProduct2.webp",
        title: 'The "Creamy & Crunchy" Duo',
        price: 30
    },
    {
        imageSrc: "/assets/ProductStore/imageProduct3.webp",
        title: 'Crunchy Pistachio Spread',
        price: 15
    },
    {
        imageSrc: "/assets/ProductStore/imageProduct4.webp",
        title: 'Creamy Pistachio Spread',
        price: 15
    }
]
export const LinkGridShop = () => {
    return (
        <section data-section="shop"
                 className="min-h-14 px-4 grid grid-cols-2 gap-2">
            {products.length <= 0 ? <p className="col-span-2 text-center lg:text-lg text-red-600 bg-red-100 font-bold tracking-wide mt-4 p-2">There are no products yet</p> 
            : products.map(product => (
                <ProductCard key={product.imageSrc} product={product} />
            ))}
        </section>
    )
}