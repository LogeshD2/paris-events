import { Search } from "lucide-react";
import { SearchBarProps } from "../types";


const SearchBar = ({onChange}: SearchBarProps) => {

    return (
        <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
            <input 
                type="text" 
                placeholder="Rechercher un événement..." 
                className="w-full text-base bg-white font-display pl-12 pr-4 py-4 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-yellow-500"
                onChange={e => onChange(e.target.value)}    
            />
        </div>
    )

}

export default SearchBar;