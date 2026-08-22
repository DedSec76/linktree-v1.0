import { SpanIcon } from "./SpanIcon"

export const ProfileCollageCard = ({ image_collage }) => {
    
    return (
        <div className="p-3 profileDetailsCard">
            <div className="flex flex-col items-center">
                <section className="grid grid-cols-4 rounded-3xl overflow-hidden ">
                    {image_collage.length <= 0 ? <p>Aún no hay imagenes</p>
                    : image_collage.map(image => (
                        <img key={image.id} className="object-center object-cover w-full h-full nth-of-type-[1]:col-span-2 nth-of-type-[1]:row-span-2" 
                             src={image.imageSrc} 
                             alt={`An image from the image collage`} />
                    ))}
                </section>

                <div className="mt-2 w-full flex justify-between items-center">
                    <div className="w-12 h-12"></div>
                    <div className="flex flex-col">
                        <p className="font-bold">follow our journey on IG 🚀</p>
                        <p>eatpistakio . 30.1k followers</p>
                        <a className="text-xs font-bold rounded-full mt-2 py-1.5 text-center bg-button-style-text/20" href="#">Follow on Instagram</a>
                    </div>
                    <button className="mr-1"><SpanIcon text={"more_vert"} /></button>
                </div>
            </div>
        </div>
    )
}