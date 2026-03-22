import { HeroSectionProps } from "../types";
import SearchBar from "./SearchBar";

const HeroSection = ({ onSearch }: HeroSectionProps) => {

    return (
        <section className="flex justify-center items-center h-screen relative">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34')" }}
            />
            <div className="absolute inset-0 bg-black/40 z-[1]" />
            
            <div className="container relative z-10 max-w-3xl">
                <div className="flex flex-col justify-center items-center gap-5 ">
                    <span className="text-yellow-500 text-sm uppercase tracking-[0.3rem]">Découvrez Paris</span>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl text-white">Sortir à Paris</h1>
                    <h2 className="text-lg md:text-xl text-stone-100/70 max-w-xl text-center">Concerts, spectacles, expositions, sport — trouvez votre prochain événement culturel dans la capitale.</h2>

                    <div className="flex gap-5 w-full">
                        <SearchBar onChange={onSearch}/>
                        <button                                                                                                                                  
                            onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}                                            
                            className="bg-yellow-500 px-6 py-4 rounded-xl text-white font-medium"                                                                  
                            >                                                                                                                                        
                            Rechercher                                                                                                                             
                        </button>
                    </div>
                       
                </div>  
            </div>
            
        </section>
    )
}

export default HeroSection;