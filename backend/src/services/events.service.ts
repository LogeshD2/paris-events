import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg'    
import 'dotenv/config'                                                                                                                                                                                                               

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL })
const prisma = new PrismaClient({ adapter });

export const getAllEvents = async () => {
    return await prisma.event.findMany()
}


export const fetchExternalEvents = async () => {
    const response = await fetch('https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/que-faire-a-paris-/records')                   
    const data = await response.json()
    return data.results
}

export const syncEvents = async () => {
    const externalEvents = await fetchExternalEvents();
    const existingEvents = await getAllEvents();
    const existingIds = new Set(existingEvents.map(e => e.id))

    const newEvents = externalEvents
    .filter((e: any) => !existingIds.has(e.event_id))                                                                                        
    .map((e: any) => ({                                                                                                                      
      id: e.event_id,                                                                                                                        
      title: e.title,                                                                                                                        
      lead_text: e.lead_text ?? null,                                                                                                      
      description: e.description ?? null,                                                                                                    
      date_start: e.date_start ?? null,                                                                                                      
      date_end: e.date_end ?? null,
      cover_url: e.cover_url ?? null,                                                                                                        
      address_name: e.address_name ?? null,                                                                                                  
      address_street: e.address_street ?? null,
      address_zipcode: e.address_zipcode ?? null,                                                                                            
      address_city: e.address_city ?? null,                                                                                                  
      price_type: e.price_type ?? null,
      price_detail: e.price_detail ?? null,                                                                                                  
      qfap_tags: e.qfap_tags ?? null,                                                                                                      
      url: e.url ?? null,                                                                                                                    
    }))

    
    if(newEvents.length > 0)
    {
        await prisma.event.createMany({ data: newEvents })
    }
}