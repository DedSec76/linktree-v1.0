import { SpanIcon } from "./SpanIcon"

export const ProfileLinkCard = ({imageSrc, text}) => {
    return (
        <a href="#" className="rounded-full hover:border-b hover:border-r">
            <div className="profileLinkCard">
                <div className="w-12 h-12">{imageSrc ? <img className="rounded-full w-full h-full" src={imageSrc} alt={`Imagen para la tarjeta haciendo referencia a ${text}`} />: "" }</div>
                <p className="font-bold">{text}</p>
                <button className="mr-4"><SpanIcon text={"more_vert"} /></button>
            </div>
        </a>
    )
}