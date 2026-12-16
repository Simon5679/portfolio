import { contact } from "../data/projects";

// Icônes SVG inline (logos, sans texte). size = taille en px.
export default function ContactIcons({ size = 22, gap = "gap-5" }) {
  const cls =
    "text-[#efece6] hover:text-[#ff3d1f] transition";
  return (
    <div className={`flex items-center ${gap}`}>
      {/* LinkedIn */}
      <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={cls}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
        </svg>
      </a>
      {/* Email */}
      <a href={`mailto:${contact.email}`} aria-label="Email" className={cls}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="m22 7-10 6L2 7"/>
        </svg>
      </a>
      {/* Téléphone */}
      <a href={`tel:${contact.phone}`} aria-label="Phone" className={cls}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      </a>
      {/* Vimeo */}
      <a href={contact.vimeo} target="_blank" rel="noreferrer" aria-label="Vimeo" className={cls}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.98 6.66c-.1 2.34-1.74 5.55-4.9 9.62-3.27 4.25-6.04 6.38-8.3 6.38-1.4 0-2.58-1.3-3.55-3.88l-1.93-7.1c-.72-2.58-1.49-3.88-2.32-3.88-.18 0-.81.38-1.88 1.13L0 7.48c1.22-1.07 2.42-2.14 3.6-3.22 1.63-1.4 2.85-2.14 3.67-2.22 1.93-.18 3.12 1.13 3.57 3.95.48 3.04.81 4.93 1 5.67.55 2.52 1.16 3.78 1.83 3.78.52 0 1.3-.82 2.34-2.46 1.04-1.64 1.6-2.89 1.67-3.75.14-1.34-.38-2.01-1.57-2.01-.56 0-1.14.13-1.73.38 1.16-3.78 3.36-5.61 6.62-5.51 2.41.07 3.55 1.64 3.4 4.71z"/>
        </svg>
      </a>
    </div>
  );
}
