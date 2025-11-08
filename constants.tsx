import { LotteryGame } from './types';
import React from 'react';

export const LOTTERY_GAMES: LotteryGame[] = [
  {
    id: 'mega-sena',
    name: 'Mega-Sena',
    description: 'Escolha 6 números de 1 a 60',
    totalNumbers: 60,
    numbersToChoose: 6,
    maxNumbersToChoose: 15,
    color: 'from-green-500 to-teal-500',
    accentColor: 'bg-green-500',
    prices: {
        6: 5.00, 7: 35.00, 8: 140.00, 9: 420.00, 10: 1050.00,
        11: 2310.00, 12: 4620.00, 13: 8580.00, 14: 15015.00, 15: 25025.00
    }
  },
  {
    id: 'lotofacil',
    name: 'Lotofácil',
    description: 'Escolha 15 números de 1 a 25',
    totalNumbers: 25,
    numbersToChoose: 15,
    maxNumbersToChoose: 20,
    color: 'from-purple-500 to-indigo-500',
    accentColor: 'bg-purple-500',
    prices: {
        15: 3.00, 16: 48.00, 17: 408.00, 18: 2448.00, 19: 11628.00, 20: 46512.00
    }
  },
  {
    id: 'quina',
    name: 'Quina',
    description: 'Escolha 5 números de 1 a 80',
    totalNumbers: 80,
    numbersToChoose: 5,
    maxNumbersToChoose: 15,
    color: 'from-blue-500 to-cyan-500',
    accentColor: 'bg-blue-500',
    prices: {
        5: 2.50, 6: 15.00, 7: 52.50, 8: 140.00, 9: 315.00, 10: 630.00,
        11: 1155.00, 12: 1980.00, 13: 3217.50, 14: 5005.00, 15: 7507.50
    }
  },
  {
    id: 'lotomania',
    name: 'Lotomania',
    description: 'Escolha 50 números de 0 a 99',
    totalNumbers: 100,
    numbersToChoose: 50,
    color: 'from-orange-500 to-amber-500',
    accentColor: 'bg-orange-500',
    prices: {
        50: 3.00
    }
  },
];

export const StarIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd" />
  </svg>
);

export const LockIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
    </svg>
);

export const TicketIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
        <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
    </svg>
);

export const ArrowLeftIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);

export const CalendarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-4.5 12h22.5" />
    </svg>
);

export const PixIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 256 256" fill="currentColor">
        <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48.49-112.49-48,48a12,12,0,0,1-17,0l-48-48a12,12,0,0,1,17-17L128,98.05l48.49-48.54a12,12,0,0,1,17,17Z"/>
        <path d="M102.11,141.89,88.4,155.6a12,12,0,0,0,0,17l13.71,13.71a12,12,0,0,0,17,0l27.42-27.42a12,12,0,0,0,0-17L132.82,128Z"/>
        <path d="m112.4,115.6-13.71-13.71a12,12,0,0,0-17,0L54.28,129.3a12,12,0,0,0,0,17l27.42,27.42a12,12,0,0,0,17,0L112.4,160Z"/>
    </svg>
);

export const CreditCardIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.75 3.75h-13.5A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25zM18.75 5.25h1.5V6a.75.75 0 01-.75.75H3.75A.75.75 0 013 6v-.75h1.5v.75a.75.75 0 00.75.75h12a.75.75 0 00.75-.75V5.25zM20.25 9H3.75V6h16.5v3z" />
        <path d="M15 12.75H9a.75.75 0 000 1.5h6a.75.75 0 000-1.5z" />
    </svg>
);

export const CheckCircleIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.06-1.06l-3.103 3.103-1.48-1.48a.75.75 0 10-1.06 1.06l2 2a.75.75 0 001.06 0l3.643-3.643z" clipRule="evenodd" />
    </svg>
);

export const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413 0 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.296-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
);

export const UsersIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM1.5 15.75a8.25 8.25 0 0116.5 0v1.125c0 1.657-1.343 3-3 3H3c-1.657 0-3-1.343-3-3V15.75zM19.5 15.75a2.25 2.25 0 00-2.25-2.25H15a.75.75 0 000 1.5h2.25a.75.75 0 01.75.75v.375c.607.034 1.18.164 1.75.383V15.75z" />
    </svg>
);

export const CurrencyDollarIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182.97-.773 2.37-1.21 3.772-1.21 1.657 0 3.19.7 4.24 1.818M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
