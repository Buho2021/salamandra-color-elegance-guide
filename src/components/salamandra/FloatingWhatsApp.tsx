import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { brandContact } from '@/lib/salamandra';
import { showFloatingWhatsapp } from '@/lib/seo';
export default function FloatingWhatsApp() { const { pathname } = useLocation(); if (!showFloatingWhatsapp(pathname)) return null; return <Tooltip><TooltipTrigger asChild><Button variant="hero" size="icon" className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full" asChild><a href={brandContact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle aria-hidden="true" className="h-5 w-5" /></a></Button></TooltipTrigger><TooltipContent side="left">Contactar por WhatsApp</TooltipContent></Tooltip>; }
