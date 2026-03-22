import { Event } from "../types";
import { Calendar, MapPin, X, Euro, ExternalLink } from "lucide-react";
import * as Dialog from '@radix-ui/react-dialog';
import IconLabel from "./IconLabel";

const EventCard = ({                                                                                                                       
    id,                                                                                                                                      
    title,                                                                                                                                   
    lead_text,
    description,
    date_start,
    date_end,
    cover_url,
    address_name,
    address_street,
    address_zipcode,                                                                                                                         
    address_city,
    price_type,                                                                                                                              
    price_detail,                                                                                                                          
    qfap_tags,
    url,
  }: Event) => {
    return (
        <Dialog.Root>
            <Dialog.Trigger asChild>
                <div className="bg-white rounded-xl group cursor-pointer transition-transform duration-700 hover:-translate-y-2 hover:shadow-xl overflow-hidden">
                    <div className="relative h-64 overflow-hidden">
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 rounded-t-xl transition-all duration-700 group-hover:scale-105"
                            style={{ backgroundImage: `url('${cover_url ?? 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'}')` }}
                        />
                        <span className="absolute top-4 left-4 bg-slate-900/85 text-white z-10 rounded-full py-2 px-4 text-sm">
                            {qfap_tags ? qfap_tags?.split(';').join(', ') : 'Autre'}
                        </span>
                    </div>

                    <div className="mt-6 p-5">
                        <h3 className="text-lg mb-2">
                            {title}
                        </h3>
                        <p className="text-sm mb-4 text-slate-600 line-clamp-3">
                            {lead_text}
                        </p>
                        <div className="flex flex-col gap-1">
                            <IconLabel icon={Calendar} label={date_start ? new Date(date_start).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long', year: 'numeric'}) : "Non renseigné"}/>
                            <IconLabel icon={MapPin} label={address_street ? address_street : "Non renseigné"}/>
                        </div>
                    </div>
                    
                </div>
            </Dialog.Trigger>

            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"/>
                <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl z-50 outline-none max-w-2xl w-full animate-in fade-in-0 zoom-in-95 duration-200 pb-6 overflow-y-auto max-h-[90vh]">
                    <div className="relative h-64 overflow-hidden">
                        <div    
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 rounded-t-xl transition-all duration-700"
                            style={{ backgroundImage: `url('${cover_url ?? 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'}')` }}
                        />
                        <Dialog.Close className="absolute top-4 right-4 z-10 outline-none rounded-full bg-slate-900 hover:bg-slate-900/70 p-2">
                            <X className="w-6 h-6 text-white"/>
                        </Dialog.Close>
                    </div>
                    <div className="mx-6 mt-12">
                        <span className="bg-stone-200 px-4 py-1 rounded-full">
                            {qfap_tags ? qfap_tags?.split(';').join(', ') : 'Autre'}
                        </span>

                        <div>
                            <h2 className="text-3xl mt-6 text-black">
                                {title}
                            </h2>
                            <p className="text-md text-slate-600 mt-6">
                                {lead_text}
                            </p>
                            <div className="flex flex-col gap-1 mt-6">
                                <IconLabel icon={Calendar} label={date_start ? new Date(date_start).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long', year: 'numeric'}) : "Non renseigné"}/>
                                <IconLabel icon={MapPin} label={address_street ? address_street : "Non renseigné"}/>
                                <IconLabel icon={Euro} label={price_detail?.replace(/<[^>]*>/g, '') ?? 'Non renseigné'}/>
                            </div>

                             <div className="border-b my-6 text-slate-600"/>

                            <div className="text-slate-600">
                                {description?.replace(/<[^>]*>/g, '') ?? 'Non renseigné'}
                            </div>
                        </div>
                        
                        <a href={url ?? undefined} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex justify-center items-center gap-2 bg-black px-4 py-2 rounded-lg mt-6 transition-opacity duration-300 hover:opacity-50">
                            <ExternalLink className="w-5 h-5 text-white"/>
                            <p className="text-white">Plus d'infos</p>
                        </a>

                        
                    </div>
                </Dialog.Content>
            </Dialog.Portal>

            
        </Dialog.Root>


        
    )
}

export default EventCard;