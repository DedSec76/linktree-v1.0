import { SpanIcon } from "./SpanIcon"

export const ActionButton = ({ icon }) => {
    return (
        <button className="cursor-pointer bg-[#f1f1f1]/60 rounded-2xl w-10 h-10">
            <SpanIcon className={"text-[24px]"} text={icon} />
        </button>
    )
}