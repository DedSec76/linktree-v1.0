import { SpanIcon } from "../ui/SpanIcon"

export const ProductCard = ({product}) => {
    return (
        <a href="#"
           className="relative overflow-hidden transition-all duration-300 ease-out">
            <div className="relative z-10 flex flex-col overflow-hidden profileDetailsCard">
                
                <img src={product.imageSrc} alt="imagen de product" />

                <div className="relative p-4 pr-12">
                    <h3 className="truncate font-bold">{product.title}</h3>
                    <p className="text-button-style-text/60">${product.price}</p>

                    <button className="text-principalText/60 absolute top-1/2 -translate-y-1/2 right-4">
                        <SpanIcon text={"more_vert"} />
                    </button>
                </div>
            </div>
        </a>
    )
}