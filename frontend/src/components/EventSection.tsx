import EventCard from "./EventCard";
import Tag from "./Tag";
import { useEvents } from '../hooks/useEvents'
import { useEffect, useState } from "react";

const EventSection = ({search} : {search: string}) => {

    const { events, filteredEvents: searchedEvents } = useEvents(search)
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
    const categories = [... new Set(
        events.flatMap(e => e.qfap_tags?.split(";") ?? [])
    )]
    const filteredEvents = selectedCategory
        ? searchedEvents.filter(e => e.qfap_tags?.includes(selectedCategory))
        : searchedEvents

    const [visibleCount, setVisibleCount] = useState(6)
    const visibleEvents = filteredEvents.slice(0, visibleCount);


    useEffect(() => {
        setVisibleCount(6)
    }, [selectedCategory, search])

    return (
        <section id="events" className="bg-amber-50 py-12 px-4">
            <div className="flex justify-center">
                <div className="flex gap-4">
                    <Tag name="Tous" isSelected={selectedCategory === null} onClick={() => setSelectedCategory(null)}/>
                    {categories.map(categorie => (
                        <Tag name={categorie} isSelected={categorie === selectedCategory} onClick={() => setSelectedCategory(categorie)}/>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {visibleEvents.map(event => (
                    <EventCard key={event.id} {...event}/>
                ))}
            </div>

            <div>
                {
                    visibleCount < filteredEvents.length && 
                    (
                        <button                                                                                                                                  
                            onClick={() => setVisibleCount(prev => prev + 6)}
                            className="mt-8 mx-auto block bg-black text-white px-6 py-3 rounded-xl hover:opacity-70 transition-opacity duration-300"               
                            >                                                                                                                                        
                            Charger plus
                        </button> 
                    )
                }
            </div>
           
        </section>
    )
}

export default EventSection;