'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Plane, Building2, Users, CreditCard,
  Check, Star, MapPin, Shield, ChevronDown, ChevronUp, Plus, Minus,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';

// ─── Types ──────────────────────────────────────────────────────────────────
interface HotelOption {
  id: string;
  name: string;
  location: string;
  stars: number;
  pricePerNight: string;
  priceRaw: number;
  image: string;
  tags: string[];
  desc: string;
}

interface PassengerForm {
  firstName: string;
  lastName: string;
  dob: string;
  passport: string;
  nationality: string;
  dietary: string;
}

// ─── Hotel Data ──────────────────────────────────────────────────────────────
const hotelsByCity: Record<string, HotelOption[]> = {
  nice: [
    {
      id: 'negresco',
      name: 'Hôtel Negresco',
      location: 'Promenade des Anglais, Nice',
      stars: 5,
      pricePerNight: '€850',
      priceRaw: 850,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Sea View', 'Michelin Restaurant', 'Belle Époque'],
      desc: 'Iconic palace on the Promenade des Anglais since 1913.',
    },
    {
      id: 'bellerives',
      name: 'Hôtel Belles Rives',
      location: 'Juan-les-Pins, Antibes',
      stars: 5,
      pricePerNight: '€1,200',
      priceRaw: 1200,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Private Beach', 'Art Deco', 'Jazz Heritage'],
      desc: 'Former home of F. Scott Fitzgerald — a waterfront Art Deco jewel.',
    },
    {
      id: 'chateau-stmartin',
      name: 'Château Saint-Martin & Spa',
      location: 'Vence, 25 min from Nice',
      stars: 5,
      pricePerNight: '€680',
      priceRaw: 680,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Relais & Châteaux', 'Infinity Pool', 'Olive Groves'],
      desc: 'Medieval fortress transformed into a Relais & Châteaux retreat.',
    },
  ],
  paris: [
    {
      id: 'fsg5',
      name: 'Four Seasons George V',
      location: '8th Arrondissement, Paris',
      stars: 5,
      pricePerNight: '€1,800',
      priceRaw: 1800,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['3 Michelin Stars', 'Iconic Lobby', 'Eiffel Views'],
      desc: 'The quintessential Parisian palace, steps from the Champs-Élysées.',
    },
    {
      id: 'ritz-paris',
      name: 'Ritz Paris',
      location: 'Place Vendôme, Paris',
      stars: 5,
      pricePerNight: '€2,100',
      priceRaw: 2100,
      image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=80',
      tags: ['Place Vendôme', 'Historic Bar', 'Coco Chanel Suite'],
      desc: 'The most iconic address in Paris — opening since 1898.',
    },
    {
      id: 'le-bristol',
      name: 'Le Bristol Paris',
      location: 'Faubourg Saint-Honoré, Paris',
      stars: 5,
      pricePerNight: '€1,500',
      priceRaw: 1500,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Rooftop Pool', 'Epicure 3★', 'Shopping District'],
      desc: "Palace on Paris's most exclusive shopping street.",
    },
  ],
  dubai: [
    {
      id: 'burj-al-arab',
      name: 'Burj Al Arab Jumeirah',
      location: 'Jumeirah Beach Road, Dubai',
      stars: 7,
      pricePerNight: '$3,500',
      priceRaw: 3500,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=80',
      tags: ['Butler Service', 'Helipad', 'Underwater Restaurant'],
      desc: "The world's most recognized ultra-luxury hotel.",
    },
    {
      id: 'armani-dubai',
      name: 'Armani Hotel Dubai',
      location: 'Burj Khalifa, Downtown Dubai',
      stars: 5,
      pricePerNight: '$1,800',
      priceRaw: 1800,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Burj Khalifa Views', 'Armani Design', 'Sky Pool'],
      desc: "Giorgio Armani's first hotel inside the world's tallest tower.",
    },
    {
      id: 'atlantis-royal',
      name: 'Atlantis The Royal',
      location: 'Palm Jumeirah, Dubai',
      stars: 5,
      pricePerNight: '$2,800',
      priceRaw: 2800,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['17 Pools', 'Nobu Restaurant', 'Sky Pool Villa'],
      desc: "Dubai's most spectacular ultra-luxury resort.",
    },
  ],
  monaco: [
    {
      id: 'hotel-de-paris',
      name: 'Hôtel de Paris Monte-Carlo',
      location: 'Casino Square, Monaco',
      stars: 5,
      pricePerNight: '€2,800',
      priceRaw: 2800,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Casino Views', 'Louis XV Restaurant', 'Grand Prix'],
      desc: 'The legendary palace overlooking the Casino de Monte-Carlo.',
    },
    {
      id: 'metropole-monaco',
      name: 'Hôtel Métropole Monte-Carlo',
      location: 'Monte-Carlo, Monaco',
      stars: 5,
      pricePerNight: '€1,600',
      priceRaw: 1600,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Joël Robuchon', 'Spa Métropole', 'Belle Époque'],
      desc: 'Belle Époque palace with a 2-Michelin-star restaurant.',
    },
  ],
  ibiza: [
    {
      id: 'nobu-ibiza',
      name: 'Nobu Hotel Ibiza Bay',
      location: 'Talamanca Bay, Ibiza',
      stars: 5,
      pricePerNight: '€1,400',
      priceRaw: 1400,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Beachfront', 'Nobu Restaurant', 'Infinity Pool'],
      desc: "Robert De Niro's Nobu brand meets Ibiza's white-hot scene.",
    },
    {
      id: 'destino-ibiza',
      name: 'Destino Pacha Ibiza',
      location: 'Cap Martinet, Ibiza',
      stars: 5,
      pricePerNight: '€1,100',
      priceRaw: 1100,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Cliffside Pools', 'DJ Sunset Sessions', 'Sea Views'],
      desc: 'Cliffside retreat with legendary sunset pool parties.',
    },
  ],
  // ── Germany ────────────────────────────────────────────────────────────
  berlin: [
    {
      id: 'adlon',
      name: 'Hotel Adlon Kempinski',
      location: 'Pariser Platz, Berlin',
      stars: 5,
      pricePerNight: '€820',
      priceRaw: 820,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Brandenburg Gate Views', 'Iconic Bar', 'Michelin Dining'],
      desc: "Berlin's most legendary palace — steps from the Brandenburg Gate.",
    },
    {
      id: 'das-stue',
      name: 'Das Stue',
      location: 'Tiergarten, Berlin',
      stars: 5,
      pricePerNight: '€560',
      priceRaw: 560,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Tiergarten Views', 'Design Hotel', 'Michelin Restaurant'],
      desc: 'Former Royal Danish Embassy transformed into a design masterpiece.',
    },
    {
      id: 'waldorf-berlin',
      name: 'Waldorf Astoria Berlin',
      location: 'Kurfürstendamm, Berlin',
      stars: 5,
      pricePerNight: '€650',
      priceRaw: 650,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Ku\u2019damm Landmark', 'Rooftop Pool', 'Guerlain Spa'],
      desc: 'Soaring tower with panoramic Berlin views on the Kurfürstendamm.',
    },
  ],
  hamburg: [
    {
      id: 'fontenay',
      name: 'The Fontenay',
      location: 'Außenalster, Hamburg',
      stars: 5,
      pricePerNight: '€780',
      priceRaw: 780,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Lake Views', 'Rooftop Spa', 'Private Member Club'],
      desc: "Hamburg's newest grand hotel — an architectural icon on the Außenalster.",
    },
    {
      id: 'vier-jahreszeiten-hh',
      name: 'Fairmont Hotel Vier Jahreszeiten',
      location: 'Binnenalster, Hamburg',
      stars: 5,
      pricePerNight: '€690',
      priceRaw: 690,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Alster Views', 'Historic Palace', 'Haerlin Restaurant'],
      desc: 'Hamburg\'s grande dame since 1897 — timeless elegance on the Alster.',
    },
    {
      id: 'atlantic-hamburg',
      name: 'Hotel Atlantic Kempinski',
      location: 'An der Alster, Hamburg',
      stars: 5,
      pricePerNight: '€520',
      priceRaw: 520,
      image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=80',
      tags: ['Art Nouveau', 'Alster Terrace', 'Grill Restaurant'],
      desc: 'White Art Nouveau palace — a Hamburg icon since 1909.',
    },
  ],
  munich: [
    {
      id: 'bayerischer-hof',
      name: 'Bayerischer Hof',
      location: 'Promenadeplatz, Munich',
      stars: 5,
      pricePerNight: '€880',
      priceRaw: 880,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Rooftop Bar', 'Blue Spa', '7 Restaurants'],
      desc: 'The heart of Munich since 1841 — palace hotel, art gallery and spa.',
    },
    {
      id: 'kempinski-munich',
      name: 'Hotel Vier Jahreszeiten Kempinski',
      location: 'Maximilianstraße, Munich',
      stars: 5,
      pricePerNight: '€960',
      priceRaw: 960,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Maximilianstraße', 'Historic Palace', 'Spa & Pool'],
      desc: "Munich's most prestigious address on the royal Maximilianstraße.",
    },
    {
      id: 'mandarin-munich',
      name: 'Mandarin Oriental Munich',
      location: 'Altstadt, Munich',
      stars: 5,
      pricePerNight: '€820',
      priceRaw: 820,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Rooftop Pool', 'Altstadt', 'Mark\'s Restaurant'],
      desc: 'Intimate boutique palace steps from the Viktualienmarkt.',
    },
  ],
  frankfurt: [
    {
      id: 'jumeirah-ffm',
      name: 'Jumeirah Frankfurt',
      location: 'Westend, Frankfurt',
      stars: 5,
      pricePerNight: '€490',
      priceRaw: 490,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=80',
      tags: ['Skyline Views', 'Talise Spa', 'Lumi Rooftop'],
      desc: 'Contemporary luxury tower with Frankfurt skyline panoramas.',
    },
    {
      id: 'villa-kennedy',
      name: 'Villa Kennedy',
      location: 'Sachsenhausen, Frankfurt',
      stars: 5,
      pricePerNight: '€560',
      priceRaw: 560,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Garden Villa', 'Main River', 'Kennedy History'],
      desc: 'Elegant villa where President Kennedy once stayed — secluded luxury.',
    },
    {
      id: 'steigenberger-ffm',
      name: 'Steigenberger Frankfurter Hof',
      location: 'Altstadt, Frankfurt',
      stars: 5,
      pricePerNight: '€440',
      priceRaw: 440,
      image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=80',
      tags: ['Historic Palace', 'Oscar\'s Bar', 'Central Location'],
      desc: 'Frankfurt\'s grand classic since 1876 — art and architecture combined.',
    },
  ],
  hannover: [
    {
      id: 'kastens-luisenhof',
      name: 'Kastens Hotel Luisenhof',
      location: 'Luisenstraße, Hannover',
      stars: 5,
      pricePerNight: '€290',
      priceRaw: 290,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Historic Palace', 'Spa', 'Central Location'],
      desc: "Hannover's grand address since 1856 — elegant and central.",
    },
    {
      id: 'sheraton-pelikan',
      name: 'Sheraton Hannover Pelikan Hotel',
      location: 'Pelikanviertel, Hannover',
      stars: 5,
      pricePerNight: '€250',
      priceRaw: 250,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Industrial Heritage', 'Pool & Spa', 'Pelikan District'],
      desc: 'Iconic conversion of the historic Pelikan factory into luxury rooms.',
    },
  ],
  braunschweig: [
    {
      id: 'steigenberger-bs',
      name: 'Steigenberger Parkhotel',
      location: 'Weststadt, Braunschweig',
      stars: 4,
      pricePerNight: '€210',
      priceRaw: 210,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Park Views', 'Spa', 'Fine Dining'],
      desc: 'Classic parkside hotel — the finest address in Braunschweig.',
    },
    {
      id: 'dormero-bs',
      name: 'Dormero Hotel Braunschweig',
      location: 'City Center, Braunschweig',
      stars: 4,
      pricePerNight: '€185',
      priceRaw: 185,
      image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=80',
      tags: ['City Center', 'Design Rooms', 'Rooftop Terrace'],
      desc: 'Modern design hotel in the heart of the historic Lion City.',
    },
  ],
  duesseldorf: [
    {
      id: 'breidenbacher-hof',
      name: 'Breidenbacher Hof, Capella Hotel',
      location: 'Königsallee, Düsseldorf',
      stars: 5,
      pricePerNight: '€530',
      priceRaw: 530,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Königsallee', 'Capella Spa', 'Michelin Brasserie'],
      desc: 'Düsseldorf\'s most celebrated palace on the legendary Kö.',
    },
    {
      id: 'park-hyatt-dus',
      name: 'Park Hyatt Düsseldorf',
      location: 'Medienhafen, Düsseldorf',
      stars: 5,
      pricePerNight: '€460',
      priceRaw: 460,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Media Harbour', 'Rooftop Pool', 'Architectural Marvel'],
      desc: 'Contemporary masterpiece in the iconic Medienhafen quarter.',
    },
  ],
  cologne: [
    {
      id: 'excelsior-ernst',
      name: 'Excelsior Hotel Ernst',
      location: 'Domplatz, Cologne',
      stars: 5,
      pricePerNight: '€390',
      priceRaw: 390,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Cathedral Views', 'Historic Palace', 'Taku Restaurant'],
      desc: 'Cologne\'s grande dame since 1863 — facing the magnificent cathedral.',
    },
    {
      id: 'hyatt-cologne',
      name: 'Hyatt Regency Cologne',
      location: 'Rheinufer, Cologne',
      stars: 5,
      pricePerNight: '€290',
      priceRaw: 290,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Rhine Views', 'Rooftop Bar', 'Modern Design'],
      desc: 'Striking riverside tower with sweeping Rhine and cathedral panoramas.',
    },
  ],
  stuttgart: [
    {
      id: 'althoff-schlossgarten',
      name: 'Althoff Hotel am Schlossgarten',
      location: 'Schlossgarten, Stuttgart',
      stars: 5,
      pricePerNight: '€330',
      priceRaw: 330,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Palace Gardens', 'Zeppelin Restaurant', 'Spa'],
      desc: 'Timeless elegance adjoining Stuttgart\'s royal palace gardens.',
    },
    {
      id: 'le-meridien-stu',
      name: 'Le Méridien Stuttgart',
      location: 'City Center, Stuttgart',
      stars: 5,
      pricePerNight: '€290',
      priceRaw: 290,
      image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=80',
      tags: ['Art & Culture', 'Design Hotel', 'Heated Pool'],
      desc: 'Design-led luxury in Stuttgart\'s cultural heart.',
    },
  ],
  // ── More Europe ───────────────────────────────────────────────────────────
  amsterdam: [
    {
      id: 'hotel-de-leurope',
      name: "Hotel de l'Europe",
      location: 'Amstel Riverfront, Amsterdam',
      stars: 5,
      pricePerNight: '€680',
      priceRaw: 680,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Amstel Views', 'Bord\'Eau Restaurant', 'Spa'],
      desc: 'Victorian grand hotel gracing the Amstel river since 1896.',
    },
    {
      id: 'dylan-amsterdam',
      name: 'The Dylan Amsterdam',
      location: 'Keizersgracht, Amsterdam',
      stars: 5,
      pricePerNight: '€590',
      priceRaw: 590,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Canal House', 'Boutique', 'Vinkeles Restaurant'],
      desc: '17th-century canal house reimagined as an intimate luxury retreat.',
    },
  ],
  barcelona: [
    {
      id: 'hotel-arts',
      name: 'Hotel Arts Barcelona',
      location: 'Barceloneta Beach, Barcelona',
      stars: 5,
      pricePerNight: '€760',
      priceRaw: 760,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Beachfront', 'Enoteca Restaurant', 'Infinity Pool'],
      desc: 'Soaring tower on the seafront with Mediterranean panoramas.',
    },
    {
      id: 'mandarin-bcn',
      name: 'Mandarin Oriental Barcelona',
      location: 'Passeig de Gràcia, Barcelona',
      stars: 5,
      pricePerNight: '€890',
      priceRaw: 890,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Passeig de Gràcia', 'Rooftop Pool', 'Moments Restaurant'],
      desc: "Barcelona's most glamorous address on its most famous boulevard.",
    },
  ],
  rome: [
    {
      id: 'hotel-de-russie',
      name: 'Hotel de Russie',
      location: 'Piazza del Popolo, Rome',
      stars: 5,
      pricePerNight: '€870',
      priceRaw: 870,
      image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=80',
      tags: ['Secret Garden', 'Popolo Square', 'Spa de Russie'],
      desc: 'The Roman retreat of Cocteau and Picasso — timeless elegance.',
    },
    {
      id: 'eden-rome',
      name: 'Hotel Eden Rome',
      location: 'Via Ludovisi, Rome',
      stars: 5,
      pricePerNight: '€1,100',
      priceRaw: 1100,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=80',
      tags: ['Panoramic Terrace', 'La Terrazza Restaurant', 'Spa'],
      desc: 'Rome\'s most exclusive hilltop retreat with a legendary rooftop.',
    },
  ],
  milan: [
    {
      id: 'mandarin-milan',
      name: 'Mandarin Oriental Milan',
      location: 'Fashion District, Milan',
      stars: 5,
      pricePerNight: '€790',
      priceRaw: 790,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80',
      tags: ['Fashion Quarter', 'Rooftop Terrace', 'Spa'],
      desc: 'Four historic palazzi reimagined as Milan\'s most coveted luxury address.',
    },
    {
      id: 'park-hyatt-milan',
      name: 'Park Hyatt Milan',
      location: 'Galleria Vittorio Emanuele II, Milan',
      stars: 5,
      pricePerNight: '€860',
      priceRaw: 860,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Galleria Views', 'The Spa', 'La Cupola Restaurant'],
      desc: 'An urban sanctuary inside the historic Galleria — pure Milan elegance.',
    },
  ],
  vienna: [
    {
      id: 'sacher-wien',
      name: 'Hotel Sacher Wien',
      location: 'Philharmonikerstraße, Vienna',
      stars: 5,
      pricePerNight: '€670',
      priceRaw: 670,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Opera Ring', 'Sacher Torte', 'Imperial Elegance'],
      desc: 'Vienna\'s most storied palace — birthplace of the legendary Sacher Torte.',
    },
    {
      id: 'palais-coburg',
      name: 'Palais Coburg',
      location: 'Coburgbastei, Vienna',
      stars: 5,
      pricePerNight: '€780',
      priceRaw: 780,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Historic Palace', 'Wine Cellar', 'Private Garden'],
      desc: 'Royal 19th-century palace turned ultra-private luxury residence.',
    },
  ],
  mykonos: [
    {
      id: 'cavo-tagoo',
      name: 'Cavo Tagoo',
      location: 'Mykonos Town, Mykonos',
      stars: 5,
      pricePerNight: '€1,250',
      priceRaw: 1250,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=80',
      tags: ['Clifftop Pool', 'Sea Views', 'Celebrity Favourite'],
      desc: 'Iconic clifftop hideaway with an unforgettable infinity pool.',
    },
    {
      id: 'katikies-mykonos',
      name: 'Katikies Mykonos',
      location: 'Agios Ioannis, Mykonos',
      stars: 5,
      pricePerNight: '€980',
      priceRaw: 980,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Cycladic Architecture', 'Sunset Views', 'Infinity Pool'],
      desc: 'Sculptural white Cycladic architecture cascading to the Aegean.',
    },
  ],
  santorini: [
    {
      id: 'canaves-oia',
      name: 'Canaves Oia Epitome',
      location: 'Oia, Santorini',
      stars: 5,
      pricePerNight: '€1,850',
      priceRaw: 1850,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
      tags: ['Oia Sunset', 'Private Pool Suites', 'Caldera Views'],
      desc: "Oia's most coveted clifftop retreat — pure Santorini at its finest.",
    },
    {
      id: 'mystique-santorini',
      name: 'Mystique, a Luxury Collection Hotel',
      location: 'Oia, Santorini',
      stars: 5,
      pricePerNight: '€1,450',
      priceRaw: 1450,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Caldera Infinity Pool', 'Private Cave Suites', 'Cocktail Cave Bar'],
      desc: 'Private cave suites carved into the volcanic caldera cliffs.',
    },
  ],

  sttropez: [
    {
      id: 'chateau-messardiere',
      name: 'Château de la Messardière',
      location: 'Saint-Tropez, Côte d\'Azur',
      stars: 5,
      pricePerNight: '€2,800',
      priceRaw: 2800,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
      tags: ['Hilltop Estate', 'Michelin Dining', 'Private Beach Club'],
      desc: 'The iconic hilltop château overlooking the Bay of Saint-Tropez — the Riviera\'s most storied address.',
    },
    {
      id: 'byblos-sttropez',
      name: 'Hôtel Byblos Saint-Tropez',
      location: 'Saint-Tropez, Côte d\'Azur',
      stars: 5,
      pricePerNight: '€1,950',
      priceRaw: 1950,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
      tags: ['Village de Vacances', 'Club 55 Access', 'Les Caves du Roy'],
      desc: 'The legendary "palace without walls" — a village of private suites at the heart of Saint-Tropez.',
    },
    {
      id: 'lily-valley',
      name: 'Lily of the Valley',
      location: 'La Croix-Valmer, Côte d\'Azur',
      stars: 5,
      pricePerNight: '€1,650',
      priceRaw: 1650,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=700&q=80',
      tags: ['Cliffside Infinity Pool', 'Private Beach', 'Spa Biologique'],
      desc: 'Contemporary clifftop sanctuary with uninterrupted views across the Gulf of Saint-Tropez.',
    },
  ],

  tromso: [
    {
      id: 'malangen-resort',
      name: 'Malangen Resort',
      location: 'Tromsø Fjord, Norway',
      stars: 5,
      pricePerNight: '€2,200',
      priceRaw: 2200,
      image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700&q=80',
      tags: ['Aurora Glass Cabins', 'Fjordside Sauna', 'Arctic Cuisine'],
      desc: 'Private glass-roofed cabins on the fjord — fall asleep beneath the Northern Lights.',
    },
    {
      id: 'camp-tamok',
      name: 'Camp Tamok Arctic Lodge',
      location: 'Lyngen Alps, Tromsø',
      stars: 5,
      pricePerNight: '€3,100',
      priceRaw: 3100,
      image: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=700&q=80',
      tags: ['Dog Sled Access', 'Private Guide', 'Snowmobile Expeditions'],
      desc: 'Remote wilderness lodge in the Lyngen Alps — the ultimate base for Arctic adventure.',
    },
  ],

  lapland: [
    {
      id: 'kakslauttanen',
      name: 'Kakslauttanen Arctic Resort',
      location: 'Saariselkä, Finnish Lapland',
      stars: 5,
      pricePerNight: '€1,980',
      priceRaw: 1980,
      image: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=700&q=80',
      tags: ['Glass Igloos', 'Reindeer Safaris', 'Smoke Saunas'],
      desc: 'The world\'s most celebrated Arctic experience — private glass igloos under the aurora sky.',
    },
    {
      id: 'arctic-treehouse',
      name: 'Arctic TreeHouse Hotel',
      location: 'Rovaniemi, Finnish Lapland',
      stars: 5,
      pricePerNight: '€1,450',
      priceRaw: 1450,
      image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700&q=80',
      tags: ['Forest Suites', 'Husky Safaris', 'Santa\'s Hometown'],
      desc: 'Elevated treehouse suites nestled in snow-laden pines above the Arctic Circle.',
    },
  ],

  borabora: [
    {
      id: 'four-seasons-borabora',
      name: 'Four Seasons Resort Bora Bora',
      location: 'Motu Tehotu, Bora Bora',
      stars: 5,
      pricePerNight: '€3,400',
      priceRaw: 3400,
      image: 'https://images.unsplash.com/photo-1511316695145-4992006ffddb?w=700&q=80',
      tags: ['Overwater Bungalow', 'Private Motu', 'Coral Garden Diving'],
      desc: 'Overwater bungalows above the world\'s most luminous lagoon — with your own private motu island.',
    },
    {
      id: 'st-regis-borabora',
      name: 'The St. Regis Bora Bora Resort',
      location: 'Bora Bora, French Polynesia',
      stars: 5,
      pricePerNight: '€2,900',
      priceRaw: 2900,
      image: 'https://images.unsplash.com/photo-1540202405859-616a9026e0ba?w=700&q=80',
      tags: ['Royal Overwater Villa', 'Lagoon Excursions', 'Iridium Spa'],
      desc: 'The pinnacle of South Pacific luxury — a royal overwater villa above the turquoise lagoon.',
    },
  ],
};

const defaultHotels: HotelOption[] = [
  {
    id: 'peninsula-default',
    name: 'The Peninsula',
    location: 'City Center',
    stars: 5,
    pricePerNight: '€1,200',
    priceRaw: 1200,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&q=80',
    tags: ['City Views', 'Spa', 'Fine Dining'],
    desc: 'World-class Peninsula luxury wherever you land.',
  },
  {
    id: 'fs-default',
    name: 'Four Seasons',
    location: 'Waterfront District',
    stars: 5,
    pricePerNight: '€950',
    priceRaw: 950,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&q=80',
    tags: ['Pool', 'Wellness', 'Michelin Dining'],
    desc: 'Legendary Four Seasons service and comfort.',
  },
  {
    id: 'aman-default',
    name: 'Aman Resort',
    location: 'Private Estate',
    stars: 5,
    pricePerNight: '€2,500',
    priceRaw: 2500,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80',
    tags: ['Ultra-Private', 'Pool Villa', 'Wellness'],
    desc: "Aman's signature tranquillity and understated luxury.",
  },
];

function getHotels(to: string): HotelOption[] {
  const c = to.toLowerCase();
  // Germany
  if (c.includes('berlin')       || c.includes('ber'))          return hotelsByCity.berlin;
  if (c.includes('hamburg')      || c.includes('ham'))          return hotelsByCity.hamburg;
  if (c.includes('munich')       || c.includes('münchen') || c.includes('muc')) return hotelsByCity.munich;
  if (c.includes('frankfurt')    || c.includes('fra'))          return hotelsByCity.frankfurt;
  if (c.includes('hannover')     || c.includes('haj'))          return hotelsByCity.hannover;
  if (c.includes('braunschweig') || c.includes('bwe'))          return hotelsByCity.braunschweig;
  if (c.includes('düsseldorf')   || c.includes('dusseldorf') || c.includes('dus')) return hotelsByCity.duesseldorf;
  if (c.includes('cologne')      || c.includes('köln') || c.includes('cgn'))      return hotelsByCity.cologne;
  if (c.includes('stuttgart')    || c.includes('str'))          return hotelsByCity.stuttgart;
  // Europe
  if (c.includes('nice')         || c.includes('nce'))          return hotelsByCity.nice;
  if (c.includes('paris')        || c.includes('cdg'))          return hotelsByCity.paris;
  if (c.includes('dubai')        || c.includes('dxb'))          return hotelsByCity.dubai;
  if (c.includes('monaco')       || c.includes('mcm'))          return hotelsByCity.monaco;
  if (c.includes('ibiza')        || c.includes('ibz'))          return hotelsByCity.ibiza;
  if (c.includes('amsterdam')    || c.includes('ams'))          return hotelsByCity.amsterdam;
  if (c.includes('barcelona')    || c.includes('bcn'))          return hotelsByCity.barcelona;
  if (c.includes('rome')         || c.includes('cia') || c.includes('fco'))       return hotelsByCity.rome;
  if (c.includes('milan')        || c.includes('lin'))          return hotelsByCity.milan;
  if (c.includes('vienna')       || c.includes('wien') || c.includes('vie'))      return hotelsByCity.vienna;
  if (c.includes('mykonos')      || c.includes('jmk'))          return hotelsByCity.mykonos;
  if (c.includes('santorini')    || c.includes('jtr'))          return hotelsByCity.santorini;
  if (c.includes('tropez')       || c.includes('ltt'))          return hotelsByCity.sttropez;
  if (c.includes('troms')        || c.includes('tos'))          return hotelsByCity.tromso;
  if (c.includes('lapland')      || c.includes('rovaniemi') || c.includes('rvn')) return hotelsByCity.lapland;
  if (c.includes('bora')         || c.includes('bob'))          return hotelsByCity.borabora;
  return defaultHotels;
}

// ─── Steps config ────────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: 'Flight',      Icon: Plane        },
  { id: 2, label: 'Hotel',       Icon: Building2    },
  { id: 3, label: 'Passengers',  Icon: Users        },
  { id: 4, label: 'Payment',     Icon: CreditCard   },
];

// ─── Page entry (Suspense boundary) ─────────────────────────────────────────
export default function BookPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="w-8 h-8 border-2 border-[#9F7540] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <BookingFlow />
    </Suspense>
  );
}

// ─── Main flow ───────────────────────────────────────────────────────────────
function BookingFlow() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const locale = useLocale();
  const prefix = locale === 'en' ? '' : `/${locale}`;

  // URL params from flights page
  const jetName     = searchParams.get('jet')      || 'Citation Latitude';
  const jetCategory = searchParams.get('category') || 'Mid-Size Jet';
  const jetImage    = searchParams.get('image')    || 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&q=80';
  const jetPrice    = searchParams.get('price')    || '$4,800';
  const from        = searchParams.get('from')     || 'London (LHR)';
  const to          = searchParams.get('to')       || 'Nice (NCE)';
  const date        = searchParams.get('date')     || '';
  const pax         = Math.max(1, Math.min(parseInt(searchParams.get('pax') || '2'), 16));

  const hotels    = getHotels(to);
  const cityName  = to.split(' ')[0]; // "Nice (NCE)" → "Nice"

  // ─── State ──────────────────────────────────────────────────────────────
  const [step, setStep]           = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef]              = useState(`AV-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);

  // Step 2 – Hotel
  const [selectedHotel, setSelectedHotel] = useState<HotelOption | null>(null);
  const [nights, setNights]               = useState(2);

  // Step 3 – Passengers
  const [passengers, setPassengers] = useState<PassengerForm[]>(
    Array.from({ length: pax }, (_, i) => ({
      firstName:   i === 0 ? (user?.firstName || '') : '',
      lastName:    i === 0 ? (user?.lastName  || '') : '',
      dob:         '',
      passport:    '',
      nationality: '',
      dietary:     '',
    }))
  );
  const [openPassenger, setOpenPassenger] = useState(0);

  // Step 4 – Payment
  const savedCards      = user?.cards ?? [];
  const [useSaved, setUseSaved]           = useState(savedCards.length > 0);
  const [savedCardId, setSavedCardId]     = useState(savedCards[0]?.id ?? '');
  const [card, setCard] = useState({
    number: '', holder: user ? `${user.firstName} ${user.lastName}` : '', expiry: '', cvv: '',
  });
  const [agreed, setAgreed] = useState(false);

  // ─── Helpers ────────────────────────────────────────────────────────────
  const updatePassenger = (idx: number, field: keyof PassengerForm, val: string) =>
    setPassengers(prev => prev.map((p, i) => (i === idx ? { ...p, [field]: val } : p)));

  const canContinue = (): boolean => {
    if (step === 3) return passengers.every(p => p.firstName && p.lastName && p.dob && p.passport);
    if (step === 4) {
      if (!agreed) return false;
      if (useSaved) return !!savedCardId;
      return card.number.replace(/\s/g, '').length >= 16 && !!card.holder && card.expiry.length === 5 && card.cvv.length >= 3;
    }
    return true;
  };

  const handleNext = () => {
    if (step < 4) setStep(s => s + 1);
    else setConfirmed(true);
  };

  // ─── Confirmation screen ─────────────────────────────────────────────────
  if (confirmed) {
    return (
      <div className="min-h-screen bg-[#f5f3f3] flex items-center justify-center px-4 py-32">
        <div className="w-full max-w-lg">
          <div className="bg-white rounded-[36px] shadow-[0_24px_80px_rgba(0,0,0,0.1)] p-10 text-center">
            {/* Gold check */}
            <div className="w-20 h-20 rounded-full bg-[#9F7540]/10 flex items-center justify-center mx-auto mb-6">
              <Check size={38} className="text-[#9F7540]" />
            </div>
            <h1 className="text-3xl font-bold text-[#1b1c1c] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Booking confirmed.
            </h1>
            <p className="text-[#747878] text-sm mb-8">
              Your concierge will contact you within 30 minutes to finalise details.
            </p>

            {/* Summary card */}
            <div className="bg-[#f5f3f3] rounded-2xl p-6 mb-8 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8E3DA] pb-3">
                <span className="text-xs font-bold tracking-widest uppercase text-[#747878]">Booking reference</span>
                <span className="font-bold text-[#1b1c1c] text-lg tracking-wider font-mono">{bookingRef}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#9F7540]/10 flex items-center justify-center shrink-0">
                  <Plane size={14} className="text-[#9F7540]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1b1c1c] text-sm">{jetName}</p>
                  <p className="text-xs text-[#747878]">{from} → {to} · {date || 'Date TBC'} · {pax} pax</p>
                </div>
              </div>
              {selectedHotel && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#9F7540]/10 flex items-center justify-center shrink-0">
                    <Building2 size={14} className="text-[#9F7540]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1b1c1c] text-sm">{selectedHotel.name}</p>
                    <p className="text-xs text-[#747878]">{nights} nights · {selectedHotel.pricePerNight} / night</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#9F7540]/10 flex items-center justify-center shrink-0">
                  <Users size={14} className="text-[#9F7540]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1b1c1c] text-sm">{pax} {pax === 1 ? 'passenger' : 'passengers'}</p>
                  {passengers[0]?.firstName && (
                    <p className="text-xs text-[#747878]">{passengers[0].firstName} {passengers[0].lastName} +{pax - 1}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link href={`${prefix}/dashboard`}
                className="bg-[#1b1c1c] text-white font-semibold px-6 py-4 rounded-full hover:bg-[#9F7540] transition-all text-center">
                View Dashboard
              </Link>
              <Link href={`${prefix}/`}
                className="border border-[#E8E3DA] text-[#444748] font-medium px-6 py-3.5 rounded-full hover:bg-[#f5f3f3] transition-all text-center text-sm">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── Booking flow ────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#f5f3f3] pt-[96px]">

      {/* ── Step indicator ─────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-[#E8E3DA] sticky top-[88px] z-40">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-4">
          <div className="flex items-center">
            {STEPS.map((s, i) => {
              const Icon = s.Icon;
              const isActive = step === s.id;
              const isDone   = step > s.id;
              return (
                <div key={s.id} className="flex items-center flex-1 min-w-0">
                  <button
                    disabled={!isDone}
                    onClick={() => isDone && setStep(s.id)}
                    className={cn(
                      'flex items-center gap-2 py-2 px-3 rounded-full text-sm font-semibold transition-all shrink-0 whitespace-nowrap',
                      isActive  && 'bg-[#1b1c1c] text-white',
                      isDone    && 'text-[#9F7540] hover:bg-[#9F7540]/10 cursor-pointer',
                      !isActive && !isDone && 'text-[#BDBDBD] cursor-default',
                    )}
                  >
                    <span className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                      isActive  && 'bg-white text-[#1b1c1c]',
                      isDone    && 'bg-[#9F7540] text-white',
                      !isActive && !isDone && 'bg-[#E8E3DA] text-[#BDBDBD]',
                    )}>
                      {isDone ? <Check size={12} /> : s.id}
                    </span>
                    <span className="hidden sm:block">{s.label}</span>
                    <Icon size={13} className="sm:hidden" />
                  </button>
                  {i < STEPS.length - 1 && (
                    <div className={cn('flex-1 h-px mx-2 min-w-[12px] transition-colors', isDone ? 'bg-[#9F7540]' : 'bg-[#E8E3DA]')} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Layout ──────────────────────────────────────────────────────────── */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* ── Main panel ────────────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-5">

            {/* ── STEP 1 – Flight ───────────────────────────────────────── */}
            {step === 1 && (
              <div className="bg-white rounded-[28px] overflow-hidden shadow-card border border-[#E8E3DA]">
                {/* Aircraft hero */}
                <div className="relative h-64 overflow-hidden">
                  <img src={jetImage} alt={jetName} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[#efbe7d]">{jetCategory}</span>
                    <h2 className="text-white text-3xl font-bold mt-1" style={{ fontFamily: 'Manrope, sans-serif' }}>{jetName}</h2>
                  </div>
                  <div className="absolute top-5 right-5 bg-[#9F7540] text-white text-sm font-bold px-4 py-2 rounded-full">
                    {jetPrice} / hr
                  </div>
                </div>

                <div className="p-7">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-[#747878] mb-4">Flight Details</p>

                  {/* Route / Date / Pax tiles */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    <div className="col-span-2 md:col-span-1 bg-[#f5f3f3] rounded-2xl p-4">
                      <p className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] mb-1">From</p>
                      <p className="font-bold text-[#1b1c1c] text-sm">{from}</p>
                    </div>
                    <div className="col-span-2 md:col-span-1 bg-[#f5f3f3] rounded-2xl p-4">
                      <p className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] mb-1">To</p>
                      <p className="font-bold text-[#1b1c1c] text-sm">{to}</p>
                    </div>
                    <div className="bg-[#f5f3f3] rounded-2xl p-4">
                      <p className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] mb-1">Date</p>
                      <p className="font-bold text-[#1b1c1c] text-sm">{date || 'Flexible'}</p>
                    </div>
                    <div className="bg-[#f5f3f3] rounded-2xl p-4">
                      <p className="text-[10px] font-semibold tracking-widest uppercase text-[#747878] mb-1">Passengers</p>
                      <p className="font-bold text-[#1b1c1c] text-sm">{pax}</p>
                    </div>
                  </div>

                  {/* Trust note */}
                  <div className="flex items-center gap-3 p-4 bg-[#9F7540]/5 border border-[#9F7540]/20 rounded-2xl">
                    <Shield size={16} className="text-[#9F7540] shrink-0" />
                    <p className="text-sm text-[#444748] leading-relaxed">
                      All operators are ARGUS or Wyvern certified. Final pricing confirmed after booking review.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 2 – Hotel ─────────────────────────────────────────── */}
            {step === 2 && (
              <div>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-[#1b1c1c] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Stay in {cityName}
                  </h2>
                  <p className="text-[#747878] text-sm">
                    Extend your experience with a curated hotel. Optional — click to select.
                  </p>
                </div>

                {/* Nights counter — only shown when hotel is selected */}
                {selectedHotel && (
                  <div className="bg-white rounded-2xl p-4 border border-[#E8E3DA] mb-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#1b1c1c]">Nights</span>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setNights(n => Math.max(1, n - 1))}
                        className="w-8 h-8 rounded-full border border-[#E8E3DA] flex items-center justify-center hover:bg-[#f5f3f3] transition-all"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-bold text-[#1b1c1c] text-lg w-6 text-center">{nights}</span>
                      <button
                        onClick={() => setNights(n => n + 1)}
                        className="w-8 h-8 rounded-full border border-[#E8E3DA] flex items-center justify-center hover:bg-[#f5f3f3] transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* Hotel cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hotels.map((hotel) => {
                    const isSelected = selectedHotel?.id === hotel.id;
                    return (
                      <div
                        key={hotel.id}
                        onClick={() => setSelectedHotel(isSelected ? null : hotel)}
                        className={cn(
                          'bg-white rounded-[24px] overflow-hidden border-2 cursor-pointer transition-all duration-300 group',
                          isSelected
                            ? 'border-[#9F7540] shadow-[0_0_0_4px_rgba(159,117,64,0.12)]'
                            : 'border-[#E8E3DA] hover:border-[#9F7540]/50 hover:-translate-y-0.5',
                        )}
                      >
                        {/* Image */}
                        <div className="relative h-44 overflow-hidden">
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Stars */}
                          <div className="absolute top-3 left-3 flex gap-0.5">
                            {Array.from({ length: Math.min(hotel.stars, 5) }).map((_, i) => (
                              <Star key={i} size={10} className="text-[#efbe7d] fill-[#efbe7d]" />
                            ))}
                          </div>
                          {/* Selected badge */}
                          {isSelected && (
                            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#9F7540] flex items-center justify-center shadow-lg">
                              <Check size={14} className="text-white" />
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="p-5">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-bold text-[#1b1c1c] text-base leading-tight" style={{ fontFamily: 'Manrope, sans-serif' }}>
                              {hotel.name}
                            </h3>
                            <div className="text-right shrink-0">
                              <p className="font-bold text-[#9F7540]">{hotel.pricePerNight}</p>
                              <p className="text-[10px] text-[#747878]">/ night</p>
                            </div>
                          </div>
                          <p className="text-xs text-[#747878] flex items-center gap-1 mb-3">
                            <MapPin size={10} className="shrink-0" /> {hotel.location}
                          </p>
                          <p className="text-xs text-[#444748] mb-4 leading-relaxed">{hotel.desc}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {hotel.tags.map(tag => (
                              <span key={tag} className="text-[10px] bg-[#f5f3f3] text-[#444748] px-2 py-0.5 rounded-full">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── STEP 3 – Passengers ─────────────────────────────────────── */}
            {step === 3 && (
              <div>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-[#1b1c1c] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Passenger Details
                  </h2>
                  <p className="text-[#747878] text-sm">
                    Required information for {pax} {pax === 1 ? 'passenger' : 'passengers'}
                  </p>
                </div>

                <div className="space-y-3">
                  {passengers.map((pForm, idx) => {
                    const complete = !!(pForm.firstName && pForm.lastName && pForm.dob && pForm.passport);
                    const isOpen   = openPassenger === idx;
                    return (
                      <div key={idx} className="bg-white rounded-[24px] border border-[#E8E3DA] overflow-hidden">
                        {/* Accordion header */}
                        <button
                          onClick={() => setOpenPassenger(isOpen ? -1 : idx)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-[#fafafa] transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <span className={cn(
                              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all',
                              complete ? 'bg-[#9F7540] text-white' : 'bg-[#f5f3f3] text-[#747878]',
                            )}>
                              {complete ? <Check size={14} /> : idx + 1}
                            </span>
                            <div>
                              <p className="font-semibold text-[#1b1c1c] text-sm">
                                {pForm.firstName && pForm.lastName
                                  ? `${pForm.firstName} ${pForm.lastName}`
                                  : `Passenger ${idx + 1}`
                                }
                              </p>
                              {idx === 0 && (
                                <span className="text-[10px] text-[#9F7540] font-semibold tracking-wide">LEAD PASSENGER</span>
                              )}
                            </div>
                          </div>
                          {isOpen ? <ChevronUp size={16} className="text-[#747878]" /> : <ChevronDown size={16} className="text-[#747878]" />}
                        </button>

                        {/* Form */}
                        {isOpen && (
                          <div className="border-t border-[#f5f3f3] px-5 pb-6 pt-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {[
                                { key: 'firstName',   label: 'First Name',       type: 'text',  placeholder: 'Alessandro' },
                                { key: 'lastName',    label: 'Last Name',        type: 'text',  placeholder: 'Ferrari'    },
                                { key: 'dob',         label: 'Date of Birth',    type: 'date',  placeholder: ''           },
                                { key: 'passport',    label: 'Passport Number',  type: 'text',  placeholder: 'DE1234567'  },
                                { key: 'nationality', label: 'Nationality',      type: 'text',  placeholder: 'German'     },
                                { key: 'dietary',     label: 'Dietary (optional)', type: 'text', placeholder: 'e.g. Vegan' },
                              ].map(field => (
                                <div key={field.key}>
                                  <label className="text-[10px] font-bold tracking-widest uppercase text-[#747878] block mb-1.5">
                                    {field.label}
                                    {['firstName','lastName','dob','passport'].includes(field.key) && (
                                      <span className="text-[#9F7540] ml-1">*</span>
                                    )}
                                  </label>
                                  <input
                                    type={field.type}
                                    value={pForm[field.key as keyof PassengerForm]}
                                    onChange={e => updatePassenger(idx, field.key as keyof PassengerForm, e.target.value)}
                                    placeholder={field.placeholder}
                                    className="w-full bg-[#f5f3f3] rounded-xl px-4 py-3 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] transition-all"
                                    style={{ fontFamily: 'Inter, sans-serif' }}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── STEP 4 – Payment ──────────────────────────────────────────── */}
            {step === 4 && (
              <div>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-[#1b1c1c] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    Payment
                  </h2>
                  <p className="text-[#747878] text-sm">Secured by 256-bit encryption. We never store raw card data.</p>
                </div>

                {/* Saved cards */}
                {savedCards.length > 0 && (
                  <div className="bg-white rounded-[24px] border border-[#E8E3DA] p-5 mb-4">
                    <p className="text-sm font-bold text-[#1b1c1c] mb-3">Saved Cards</p>
                    <div className="space-y-2 mb-4">
                      {savedCards.map(c => (
                        <label
                          key={c.id}
                          className={cn(
                            'flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all',
                            useSaved && savedCardId === c.id
                              ? 'border-[#9F7540] bg-[#9F7540]/5'
                              : 'border-[#E8E3DA] hover:border-[#9F7540]/50',
                          )}
                        >
                          <input
                            type="radio"
                            name="savedCard"
                            checked={useSaved && savedCardId === c.id}
                            onChange={() => { setUseSaved(true); setSavedCardId(c.id); }}
                            className="hidden"
                          />
                          <div className={cn(
                            'w-12 h-8 rounded-md flex items-center justify-center text-xs font-black text-white shrink-0',
                            c.brand === 'visa'       && 'bg-[#1A1F71]',
                            c.brand === 'mastercard' && 'bg-[#EB001B]',
                            c.brand === 'amex'       && 'bg-[#007AC1]',
                          )}>
                            {c.brand === 'visa' ? 'VISA' : c.brand === 'mastercard' ? 'MC' : 'AMEX'}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-[#1b1c1c] text-sm tracking-widest">•••• •••• •••• {c.last4}</p>
                            <p className="text-xs text-[#747878]">{c.holder} · {c.expiry}</p>
                          </div>
                          {useSaved && savedCardId === c.id && (
                            <Check size={16} className="text-[#9F7540] shrink-0" />
                          )}
                        </label>
                      ))}
                    </div>
                    <button
                      onClick={() => setUseSaved(false)}
                      className="text-sm text-[#9F7540] font-semibold hover:underline"
                    >
                      + Use a new card
                    </button>
                  </div>
                )}

                {/* New card form */}
                {(!useSaved || savedCards.length === 0) && (
                  <div className="bg-white rounded-[24px] border border-[#E8E3DA] p-5 mb-4">
                    {savedCards.length > 0 && (
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-bold text-[#1b1c1c]">New Card</p>
                        <button onClick={() => setUseSaved(true)} className="text-xs text-[#747878] hover:text-[#1b1c1c]">
                          Use saved card
                        </button>
                      </div>
                    )}
                    <div className="space-y-3">
                      {/* Card number */}
                      <div>
                        <label className="text-[10px] font-bold tracking-widest uppercase text-[#747878] block mb-1.5">Card Number</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={card.number}
                          maxLength={19}
                          onChange={e => {
                            const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
                            const fmt    = digits.replace(/(.{4})/g, '$1 ').trim();
                            setCard(c => ({ ...c, number: fmt }));
                          }}
                          placeholder="0000 0000 0000 0000"
                          className="w-full bg-[#f5f3f3] rounded-xl px-4 py-3 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540] font-mono tracking-widest"
                        />
                      </div>
                      {/* Holder */}
                      <div>
                        <label className="text-[10px] font-bold tracking-widest uppercase text-[#747878] block mb-1.5">Cardholder Name</label>
                        <input
                          type="text"
                          value={card.holder}
                          onChange={e => setCard(c => ({ ...c, holder: e.target.value }))}
                          placeholder="Alessandro Ferrari"
                          className="w-full bg-[#f5f3f3] rounded-xl px-4 py-3 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]"
                        />
                      </div>
                      {/* Expiry + CVV */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-bold tracking-widest uppercase text-[#747878] block mb-1.5">Expiry</label>
                          <input
                            type="text"
                            maxLength={5}
                            value={card.expiry}
                            onChange={e => {
                              const d = e.target.value.replace(/\D/g, '').slice(0, 4);
                              setCard(c => ({ ...c, expiry: d.length > 2 ? `${d.slice(0,2)}/${d.slice(2)}` : d }));
                            }}
                            placeholder="MM/YY"
                            className="w-full bg-[#f5f3f3] rounded-xl px-4 py-3 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold tracking-widest uppercase text-[#747878] block mb-1.5">CVV</label>
                          <input
                            type="password"
                            maxLength={4}
                            value={card.cvv}
                            onChange={e => setCard(c => ({ ...c, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                            placeholder="•••"
                            className="w-full bg-[#f5f3f3] rounded-xl px-4 py-3 text-sm text-[#1b1c1c] focus:outline-none focus:ring-2 focus:ring-[#9F7540]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Terms checkbox */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <button
                    type="button"
                    onClick={() => setAgreed(a => !a)}
                    className={cn(
                      'w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all',
                      agreed ? 'bg-[#9F7540] border-[#9F7540]' : 'border-[#E8E3DA] hover:border-[#9F7540]',
                    )}
                  >
                    {agreed && <Check size={11} className="text-white" />}
                  </button>
                  <span className="text-sm text-[#747878] leading-relaxed">
                    I agree to the{' '}
                    <span className="text-[#9F7540] font-medium">Terms of Service</span>
                    {' '}and confirm all details are correct.
                  </span>
                </label>
              </div>
            )}

            {/* ── Navigation ──────────────────────────────────────────────── */}
            <div className="flex items-center justify-between pt-2">
              {step > 1 ? (
                <button
                  onClick={() => setStep(s => s - 1)}
                  className="flex items-center gap-2 text-[#444748] font-semibold px-5 py-3 rounded-full border border-[#E8E3DA] hover:bg-white transition-all text-sm"
                >
                  <ArrowLeft size={14} /> Back
                </button>
              ) : (
                <Link
                  href={`${prefix}/flights?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}&pax=${pax}`}
                  className="flex items-center gap-2 text-[#444748] font-semibold px-5 py-3 rounded-full border border-[#E8E3DA] hover:bg-white transition-all text-sm"
                >
                  <ArrowLeft size={14} /> Change flight
                </Link>
              )}

              <button
                onClick={handleNext}
                disabled={!canContinue()}
                className={cn(
                  'flex items-center gap-2 font-semibold px-7 py-3.5 rounded-full transition-all duration-300 text-sm',
                  canContinue()
                    ? 'bg-[#1b1c1c] text-white hover:bg-[#9F7540]'
                    : 'bg-[#E8E3DA] text-[#BDBDBD] cursor-not-allowed',
                )}
              >
                {step === 4
                  ? 'Confirm & Book'
                  : step === 2 && !selectedHotel
                    ? 'Skip Hotel'
                    : 'Continue'
                }
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* ── Booking Summary Sidebar ────────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="bg-[#1b1c1c] rounded-[28px] p-6 sticky top-[168px]">
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/40 mb-5">Booking Summary</p>

              {/* Flight row */}
              <div className="flex gap-3 pb-4 mb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-2xl bg-[#9F7540]/20 flex items-center justify-center shrink-0">
                  <Plane size={16} className="text-[#efbe7d]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-white truncate">{jetName}</p>
                  <p className="text-white/50 text-xs truncate">{from} → {to}</p>
                  {date && <p className="text-white/50 text-xs">{date}</p>}
                  <p className="text-[#efbe7d] text-xs font-bold mt-1">{jetPrice} / hr</p>
                </div>
              </div>

              {/* Hotel row */}
              {step >= 2 && (
                <div className="flex gap-3 pb-4 mb-4 border-b border-white/10">
                  <div className={cn(
                    'w-10 h-10 rounded-2xl flex items-center justify-center shrink-0',
                    selectedHotel ? 'bg-[#9F7540]/20' : 'bg-white/5',
                  )}>
                    <Building2 size={16} className={selectedHotel ? 'text-[#efbe7d]' : 'text-white/25'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    {selectedHotel ? (
                      <>
                        <p className="font-semibold text-sm text-white truncate">{selectedHotel.name}</p>
                        <p className="text-white/50 text-xs">{nights} nights · {selectedHotel.pricePerNight}</p>
                        <p className="text-[#efbe7d] text-xs font-bold mt-1">
                          {selectedHotel.priceRaw * nights >= 1000
                            ? `€${(selectedHotel.priceRaw * nights / 1000).toFixed(1)}k`
                            : `€${selectedHotel.priceRaw * nights}`}{' '}
                          total
                        </p>
                      </>
                    ) : (
                      <p className="text-white/30 text-sm">No hotel selected</p>
                    )}
                  </div>
                </div>
              )}

              {/* Passengers row */}
              <div className="flex gap-3 pb-4 mb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-2xl bg-[#9F7540]/20 flex items-center justify-center shrink-0">
                  <Users size={16} className="text-[#efbe7d]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">{pax} {pax === 1 ? 'passenger' : 'passengers'}</p>
                  {step >= 3 && passengers[0]?.firstName && (
                    <p className="text-white/50 text-xs">{passengers[0].firstName} {passengers[0].lastName}</p>
                  )}
                </div>
              </div>

              {/* Total estimate */}
              {selectedHotel && (
                <div className="bg-white/5 rounded-2xl p-4 mb-4">
                  <div className="flex justify-between text-xs text-white/50 mb-2">
                    <span>Hotel total</span>
                    <span>
                      {selectedHotel.priceRaw * nights >= 1000
                        ? `€${(selectedHotel.priceRaw * nights / 1000).toFixed(1)}k`
                        : `€${selectedHotel.priceRaw * nights}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-white/50 mb-3">
                    <span>Flight rate</span>
                    <span>{jetPrice} / hr</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-white text-sm font-semibold">Estimated total</span>
                    <span className="text-[#efbe7d] text-sm font-bold">
                      {selectedHotel.priceRaw * nights >= 1000
                        ? `€${(selectedHotel.priceRaw * nights / 1000).toFixed(1)}k+`
                        : `€${selectedHotel.priceRaw * nights}+`}
                    </span>
                  </div>
                </div>
              )}

              {/* Security note */}
              <div className="flex items-center gap-2 text-white/30 text-xs">
                <Shield size={12} className="shrink-0" />
                <span>256-bit SSL · ARGUS / Wyvern certified</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
