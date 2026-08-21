import { SpanIcon } from "./SpanIcon"

export const ProfileCollageCard = ({srcImage1, srcImage2, srcImage3, srcImage4, srcImage5}) => {
    return (
        <div className="p-3 profileDetailsCard">
            <div className="flex flex-col items-center">
                <section className="grid grid-cols-4 rounded-3xl overflow-hidden">
                    <img className="object-center object-cover w-full h-full row-span-2 col-span-2" src={srcImage1} alt="Collage de imagenes. Imagen 1" />
                    <img className="object-center object-cover w-full h-full" src={srcImage2} alt="Collage de imagenes. Imagen 2" />
                    <img className="object-center object-cover w-full h-full" src={srcImage3} alt="Collage de imagenes. Imagen 3" />
                    <img className="object-center object-cover w-full h-full" src={srcImage4} alt="Collage de imagenes. Imagen 4" />
                    <img className="object-center object-cover w-full h-full" src={srcImage5} alt="Collage de imagenes. Imagen 5" />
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