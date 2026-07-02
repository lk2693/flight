'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export interface SavedCard {
  id: string;
  last4: string;
  brand: 'visa' | 'mastercard' | 'amex';
  holder: string;
  expiry: string;
}

export interface ConciergeRequest {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'submitted' | 'review' | 'in_progress' | 'completed';
  category: 'transfer' | 'dining' | 'accommodation' | 'experience' | 'general';
}

export interface PrivateTransfer {
  id: string;
  time: string;           // e.g. '07:00 CEST'
  address: string;        // pickup address
  driver: string;         // full name
  vehicle: string;        // make + model
  licensePlate: string;
  phone: string;
  notes?: string;
}

export interface Booking {
  id: string;
  type: 'flight' | 'stay' | 'experience' | 'event';
  title: string;
  from?: string;
  to?: string;
  date: string;
  price: string;
  status: 'confirmed' | 'pending' | 'completed';
  miles: number;
  // Extended flight details
  time?: string;
  aircraft?: string;
  tailNumber?: string;
  passengers?: number;
  flightDuration?: string;
  transfer?: PrivateTransfer;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  miles: number;
  tier: 'voyager' | 'elite' | 'prestige';
  joinedAt: string;
  cards: SavedCard[];
  bookings: Booking[];
  conciergeRequests: ConciergeRequest[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { firstName: string; lastName: string; email: string; phone?: string; password: string }) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<Pick<User, 'firstName' | 'lastName' | 'phone'>>) => void;
  addCard: (card: Omit<SavedCard, 'id'>) => void;
  removeCard: (id: string) => void;
  loginDemo: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'aerovoyage_user';

/* ─── Full-featured demo account ────────────────────────────────────────── */
const DEMO_USER: User = {
  id: 'demo-001',
  firstName: 'Alexander',
  lastName: 'Hoffmann',
  email: 'demo@aerovoyage.com',
  phone: '+49 160 9000 1234',
  miles: 127_450,
  tier: 'elite',
  joinedAt: '2024-01-15T10:00:00.000Z',
  cards: [
    { id: 'card-1', last4: '4821', brand: 'amex', holder: 'ALEXANDER HOFFMANN', expiry: '09/28' },
    { id: 'card-2', last4: '7734', brand: 'visa', holder: 'ALEXANDER HOFFMANN', expiry: '03/27' },
  ],
  bookings: [
    {
      id: 'bk-1', type: 'flight', title: 'Gulfstream G650 Charter',
      from: 'Hamburg (HAM)', to: 'London (LCY)',
      date: '2026-03-08', price: '€18,200', status: 'completed', miles: 3640,
      aircraft: 'Gulfstream G650', passengers: 3, flightDuration: '2h 05m',
    },
    {
      id: 'bk-2', type: 'flight', title: 'Bombardier Global 6000 Charter',
      from: 'London (LCY)', to: 'Nice (NCE)',
      date: '2026-04-22', price: '€28,500', status: 'completed', miles: 5700,
      aircraft: 'Bombardier Global 6000', passengers: 6, flightDuration: '2h 15m',
    },
    {
      id: 'bk-3', type: 'stay', title: "Hôtel du Cap-Eden-Roc",
      date: '2026-04-23', price: '€12,400', status: 'completed', miles: 2480,
    },
    {
      id: 'bk-4', type: 'flight', title: 'Citation Longitude Charter',
      from: 'Nice (NCE)', to: 'Paris (CDG)',
      date: '2026-05-30', price: '€9,800', status: 'completed', miles: 1960,
      aircraft: 'Citation Longitude', passengers: 4, flightDuration: '1h 50m',
    },
    {
      id: 'bk-5', type: 'flight', title: 'Bombardier Global 7500 — Paris to Mykonos',
      from: 'Paris (CDG)', to: 'Mykonos (JMK)',
      date: '2026-07-15', price: '€42,000', status: 'confirmed', miles: 0,
      time: '09:30 CEST', aircraft: 'Bombardier Global 7500',
      tailNumber: 'F-BGVG', passengers: 4, flightDuration: '3h 20m',
      transfer: {
        id: 'tr-1',
        time: '07:00 CEST',
        address: 'Hôtel Le Meurice, 228 Rue de Rivoli, 75001 Paris',
        driver: 'Laurent Moreau',
        vehicle: 'Mercedes-Benz S 680 Maybach',
        licensePlate: 'AB-224-CD',
        phone: '+33 6 12 34 56 78',
        notes: 'Meet in hotel lobby. luggage handled separately by ground team.',
      },
    },
    {
      id: 'bk-6', type: 'stay', title: 'Katikies Garden, Mykonos',
      date: '2026-07-15', price: '€18,600', status: 'confirmed', miles: 0,
    },
  ],
  conciergeRequests: [
    {
      id: 'cr-1',
      title: 'Mykonos VIP Ground Arrangements',
      description: 'Private helicopter transfer from Mykonos Airport (JMK) to Villa Rocabella at Super Paradise Beach. Champagne & canapé reception on arrival. Restaurant reservations at Nobu Mykonos for 4 guests on July 17, and Scorpios Beach Club dinner for July 19.',
      date: '2026-06-28',
      status: 'in_progress',
      category: 'transfer',
    },
  ],
};

// Seed a minimal user for newly registered accounts
function createDemoUser(firstName: string, lastName: string, email: string, phone?: string): User {
  return {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    phone,
    miles: 34_750,
    tier: 'voyager',
    joinedAt: new Date().toISOString(),
    cards: [],
    bookings: [
      {
        id: '1',
        type: 'flight',
        title: 'Gulfstream G650 Charter',
        from: 'London (LHR)',
        to: 'Nice (NCE)',
        date: '2026-06-14',
        price: '€24,500',
        status: 'completed',
        miles: 4900,
      },
      {
        id: '2',
        type: 'stay',
        title: 'Villa Lumière, Côte d\'Azur',
        date: '2026-06-15',
        price: '€18,500',
        status: 'completed',
        miles: 3700,
      },
      {
        id: '3',
        type: 'flight',
        title: 'Citation Latitude Charter',
        from: 'Paris (CDG)',
        to: 'Ibiza (IBZ)',
        date: '2026-07-20',
        price: '€12,800',
        status: 'confirmed',
        miles: 0,
      },
    ],
    conciergeRequests: [],
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: User = JSON.parse(stored);
        // Always use fresh DEMO_USER data so new fields (e.g. transfer) are picked up
        if (parsed.email === DEMO_USER.email) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_USER));
          setUser(DEMO_USER);
        } else {
          setUser(parsed);
        }
      }
    } catch { /* ignore */ }
    setIsLoading(false);
  }, []);

  // Persist changes to localStorage
  const persist = useCallback((u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  }, []);

  const login = useCallback(async (email: string, _password: string) => {
    // In a real app this would call an API endpoint
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    // Check if user is already registered in localStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const existing: User = JSON.parse(stored);
      if (existing.email === email) {
        persist(existing);
        setIsLoading(false);
        return;
      }
    }
    // Demo fallback: create from email
    const firstName = email.split('@')[0].split('.')[0];
    const u = createDemoUser(firstName.charAt(0).toUpperCase() + firstName.slice(1), 'Member', email);
    persist(u);
    setIsLoading(false);
  }, [persist]);

  const register = useCallback(async ({ firstName, lastName, email, phone, password: _p }: {
    firstName: string; lastName: string; email: string; phone?: string; password: string;
  }) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const u = createDemoUser(firstName, lastName, email, phone);
    persist(u);
    setIsLoading(false);
  }, [persist]);

  const logout = useCallback(() => {
    persist(null);
  }, [persist]);

  const updateUser = useCallback((updates: Partial<Pick<User, 'firstName' | 'lastName' | 'phone'>>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addCard = useCallback((card: Omit<SavedCard, 'id'>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, cards: [...prev.cards, { ...card, id: crypto.randomUUID() }] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeCard = useCallback((id: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, cards: prev.cards.filter((c) => c.id !== id) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const loginDemo = useCallback(() => {
    persist(DEMO_USER);
  }, [persist]);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser, addCard, removeCard, loginDemo }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
