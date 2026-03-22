import { LucideIcon } from 'lucide-react'


export interface TagProps {
    id?: number,
    name: string;
    onClick?: () => void
    isSelected: boolean
}

// types/index.ts
export interface Event {
  id: number
  title: string
  lead_text: string | null
  description: string | null
  date_start: string | null
  date_end: string | null
  cover_url: string | null
  address_name: string | null
  address_street: string | null
  address_zipcode: string | null
  address_city: string | null
  price_type: string | null
  price_detail: string | null
  qfap_tags: string | null
  url: string | null
}

export interface IconLabelProps {
  icon: LucideIcon,
  label: string | null
}

export interface HeroSectionProps {
  onSearch: (value: string) => void;
}

export interface SearchBarProps {
  onChange: (value:string) => void
}