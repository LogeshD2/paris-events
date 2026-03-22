import { Request, Response } from "express";
import { getAllEvents, syncEvents } from '../services/events.service'                                                                                  

export const getEvents = async (req: Request, res: Response) => {
    await syncEvents()
    const events = await getAllEvents();
    res.json(events);
}

