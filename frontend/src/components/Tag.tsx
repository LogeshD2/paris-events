import { TagProps } from "../types";

const Tag = ({ name, onClick, isSelected }: TagProps) => {
    return <span onClick={onClick} className={`text-sm rounded-full border border-stone-200 p-4 transition-all duration-500 hover:scale-110
            ${isSelected ? "bg-black text-white scale-110 shadow-md" : "bg-white text-black"}`}>
                {name}
            </span>
}

export default Tag;