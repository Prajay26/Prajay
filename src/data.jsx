import { Linkedin, Instagram, MessageCircle, Mail, Phone } from 'lucide-react'

// Lucide no longer ships a Discord brand mark, so a minimal inline glyph keeps the same stroke language.
export function DiscordIcon({ size = 18, strokeWidth = 1.6, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M8.5 7.5c2.3-.7 4.7-.7 7 0" />
      <path d="M8.5 16.5c2.3.7 4.7.7 7 0" />
      <path d="M15.5 7.5 17 5c1.8.5 3.2 1.4 4 2.2 1.1 3 1.4 6.5.9 10.3-1.2 1.1-2.7 1.9-4.4 2.5L16 17.6" />
      <path d="M8.5 7.5 7 5c-1.8.5-3.2 1.4-4 2.2-1.1 3-1.4 6.5-.9 10.3 1.2 1.1 2.7 1.9 4.4 2.5L8 17.6" />
      <circle cx="9.3" cy="12.5" r="1.2" />
      <circle cx="14.7" cy="12.5" r="1.2" />
    </svg>
  )
}

export const LINKS = [
  { id: 'linkedin', label: 'LinkedIn', short: 'In', href: 'https://www.linkedin.com/in/prajay-prakash-b5b161191', Icon: Linkedin, external: true },
  { id: 'instagram', label: 'Instagram', short: 'Ig', href: 'https://www.instagram.com/popeyeonroids?avpt=MXQ3dnNiaXZpZzNk', Icon: Instagram, external: true },
  { id: 'whatsapp', label: 'WhatsApp', short: 'Wa', href: 'https://wa.me/971543209973', Icon: MessageCircle, external: true },
  { id: 'discord', label: 'Discord', short: 'Dc', href: 'https://discord.gg/MXFVtffb', Icon: DiscordIcon, external: true },
  { id: 'email', label: 'Email', short: 'Em', href: 'mailto:prajaytm@gmail.com', Icon: Mail, external: false, value: 'prajaytm@gmail.com' },
  { id: 'phone', label: 'Phone', short: 'Ph', href: 'tel:+971543209973', Icon: Phone, external: false, value: '+971 54 320 9973' },
]

export const RESUME_URL = '/Prajay_Prakash_Resume.pdf'
export const ABOUT = "I'm a logistics professional driven by adaptability, precision and the challenge of keeping things moving. Always evolving, always moving forward."
export const QUOTE = 'Built on adaptability. Driven by ambition.'
