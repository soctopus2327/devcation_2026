import React from 'react'
import { Github, MessageCircleCode, Instagram, Linkedin } from 'lucide-react'
import { EVENT } from '../data/content'

const SOCIALS = [
  { icon: MessageCircleCode, href: 'https://discord.gg/ZbAT5Wnfac', label: 'Discord' },
  { icon: Instagram, href: 'https://www.instagram.com/gdg_igdtuw/', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/dscigdtuw/posts/?feedView=all', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/GDG-IGDTUW', label: 'GitHub' },
]

const GDG_COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853']

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gdg-yellow flex items-center justify-center text-black text-xs font-bold font-mono">
              &lt;/&gt;
            </div>
            <div>
              <div className="text-white font-bold text-sm">
                Devcation <span className="text-gdg-yellow">Delhi 2026</span>
              </div>
              <div className="text-white/30 text-xs">GDG on Campus IGDTUW</div>
            </div>
          </div>

          {/* GDG dots */}
          <div className="flex gap-2">
            {GDG_COLORS.map((c, i) => (
              <div key={i} className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg card-glass border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:border-gdg-blue/30 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <span>© 2026 GDG on Campus IGDTUW. All rights reserved.</span>
          <span className="font-mono">
            Built with ❤️ by anushkayadav0901 & soctopus2327
          </span>
        </div>
      </div>
    </footer>
  )
}
