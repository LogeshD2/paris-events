import { useState, useEffect } from 'react'
import { fetchEvents } from '../api/events'
import { Event } from '../types'

export const useEvents = (search?: string) =>{
    const [events, setEvents] = useState<Event[]>([]);

    useEffect(() => {
        fetchEvents().then(setEvents)
    }, [])

    const filteredEvents = search
    ? events.filter((e) => e.title?.toLowerCase().includes(search.toLowerCase()))
    : events

    return {events, filteredEvents};
}