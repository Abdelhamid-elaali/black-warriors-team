'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Home, Users, Newspaper, History, Images, UserPlus, Menu, X, Moon, Sun, Globe, ChevronDown } from 'lucide-react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/components/ThemeProvider';
import en from '@/dictionaries/en.json';
import fr from '@/dictionaries/fr.json';
import ar from '@/dictionaries/ar.json';
import styles from './HeaderDock.module.css';

const dictionaries = { en, fr, ar };
type Locale = keyof typeof dictionaries;

const labels = {
  en: { navigation: 'Main navigation', theme: 'Toggle color theme', language: 'Change language', menu: 'Toggle navigation menu' },
  fr: { navigation: 'Navigation principale', theme: 'Changer le thème', language: 'Changer la langue', menu: 'Ouvrir le menu' },
  ar: { navigation: 'القائمة الرئيسية', theme: 'تبديل المظهر', language: 'تغيير اللغة', menu: 'فتح قائمة التنقل' },
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const { theme, toggleTheme } = useTheme();
  const currentLang = (params?.lang as Locale) || 'en';
  const dict = dictionaries[currentLang]?.nav || dictionaries.en.nav;
  const t = labels[currentLang] || labels.en;

  useEffect(() => {
    if (!isOpen) return;
    function closeOnOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setIsOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  function switchLanguage(lang: Locale) {
    if (lang !== currentLang) {
      const parts = (pathname || '/en').split('/');
      if (parts[1] in dictionaries) parts[1] = lang;
      else parts.splice(1, 0, lang);
      router.push(parts.join('/') + window.location.search + window.location.hash);
    }
    setIsOpen(false);
  }

  const items = [
    { label: dict.home, href: `/${currentLang}`, icon: Home },
    { label: dict.squad, href: `/${currentLang}/squad`, icon: Users },
    { label: dict.news, href: `/${currentLang}/news`, icon: Newspaper },
    { label: dict.history, href: `/${currentLang}/history`, icon: History },
    { label: dict.media, href: `/${currentLang}/media`, icon: Images },
    { label: dict.recruitment, href: `/${currentLang}/recruitment`, icon: UserPlus },
  ];

  function renderLinks() {
    return items.map(({ label, href, icon: Icon }) => {
      const active = pathname === href || (href !== `/${currentLang}` && !!pathname?.startsWith(href + '/'));
      return (
        <Link key={href} href={href} className={`${styles.item} ${active ? styles.active : ''}`}
          aria-current={active ? 'page' : undefined} onClick={() => setIsOpen(false)}>
          <span className={styles.itemIcon}><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
          <span className={styles.itemLabel}>{label}</span>
          <span className={styles.indicator} aria-hidden="true" />
        </Link>
      );
    });
  }

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.dock} dir="ltr">
        <Link href={`/${currentLang}`} className={styles.brand} aria-label="BLACK WARRIORS" onClick={() => setIsOpen(false)}>
          <img src="/logo.png" alt="" width={42} height={42} />
        </Link>
        <span className={styles.divider} aria-hidden="true" />
        <nav className={styles.desktopLinks} aria-label={t.navigation}>{renderLinks()}</nav>
        <span className={`${styles.divider} ${styles.desktopDivider}`} aria-hidden="true" />
        <div className={styles.controls}>
          <button type="button" className={styles.control} onClick={toggleTheme} aria-label={t.theme} title={t.theme}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className={`${styles.control} ${styles.language}`} aria-label={t.language}>
                <Globe size={18} aria-hidden="true" /><span>{currentLang.toUpperCase()}</span><ChevronDown size={13} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card border-border">
              {([['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']] as const).map(([lang, name]) => (
                <DropdownMenuItem key={lang} onClick={() => switchLanguage(lang)} className="cursor-pointer">
                  <span lang={lang}>{name}</span>{currentLang === lang && <span className="ms-3 text-accent">✓</span>}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <button type="button" className={`${styles.control} ${styles.menuButton}`} onClick={() => setIsOpen(!isOpen)}
            aria-label={t.menu} aria-expanded={isOpen} aria-controls="mobile-dock-navigation">
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {isOpen && <nav id="mobile-dock-navigation" className={styles.mobileLinks} aria-label={t.navigation}>{renderLinks()}</nav>}
    </header>
  );
}
