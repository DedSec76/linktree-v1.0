import { svgIcons } from "../constant/svgIcons"
import { ProfileCollageCard } from "../ui/ProfileCollageCard"
import { ProfileLinkCard } from "../ui/ProfileLinkCard"

const profile_links = [
    { id: 1, imageSrc: "", text: "Brand ambassador application ✊" },
    { id: 2, imageSrc: "/assets/ProfileCard/cardImage.webp", text: "pistakio recipe book 💌" },
    { id: 3, imageSrc: "/assets/ProfileCard/cardImage2.webp", text: "shop our website 🌟" },
    { id: 4, imageSrc: "/assets/ProfileCard/cardImage3.webp", text: "wholesale pistakio" },
    { id: 5, imageSrc: "/assets/ProfileCard/cardImage4.webp", text: "find us in store" },
    { id: 6, imageSrc: "", text: "become an affiliate ✨💓" },
    { id: 7, imageSrc: "/assets/ProfileCard/cardImage5.jpeg", text: "follow us on tiktok!" },
]
const image_collage = [
    { id: 1, imageSrc: "/assets/ProfileCollage/cuadroImage.jpg"},
    { id: 2, imageSrc: "/assets/ProfileCollage/cuadroImage2.jpg"},
    { id: 3, imageSrc: "/assets/ProfileCollage/cuadroImage3.jpg"},
    { id: 4, imageSrc: "/assets/ProfileCollage/cuadroImage4.jpg"},
    { id: 5, imageSrc: "/assets/ProfileCollage/cuadroImage5.jpg"},
]
const profile_socialmedia = [
    { id: 1, name: "instagram" },
    { id: 2, name: "tiktok" },
    { id: 3, name: "pinterest" },
    { id: 4, name: "linkedin" },
    { id: 5, name: "email" },
]
export const ProfileContent = () => {
    return (
        <section data-section="links" className="px-4 flex flex-col gap-3 min-h-10">
            {/* Link Card */}
            {profile_links.length <= 0 
            ? ( <ProfileLinkCard text={"There are no links yet"} />
            ) : profile_links.map(link => (
                <ProfileLinkCard key={link.id} imageSrc={link.imageSrc} text={link.text} />
            ))}

            {/* Image Collage Card */}
            <ProfileCollageCard image_collage={image_collage} />
            
            {/* Social Medias */}
            <div className="mt-4 flex flex-wrap justify-center items-center gap-4 h-min-16">
                { profile_socialmedia.length <= 0 ? <p>Aun no hay redes sociales</p>
                : profile_socialmedia.map(socialmedia => (
                    <button key={socialmedia.id} className="cursor-pointer">
                        <svg fill="currentColor"
                             viewBox="0 0 24 24"
                             width="32"
                             height="32"
                        >
                            {svgIcons[socialmedia.name]}
                        </svg>
                    </button>
                )) }
            </div>
        </section>
    )
} 