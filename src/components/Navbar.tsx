'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Trophy, Users, Calendar, Search, User } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = Math.min(scrollTop / Math.max(docHeight, 1), 1);
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial call
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Interpolate between carbon (#1a1a1a) at top and white (#ffffff) at bottom
    const textColor = scrollProgress < 0.3
        ? '#1a1a1a' // Dark text for light background (top)
        : scrollProgress > 0.6
            ? '#ffffff' // White text for dark background (bottom)
            : `rgba(${Math.round(26 + (255 - 26) * ((scrollProgress - 0.3) / 0.3))}, ${Math.round(26 + (255 - 26) * ((scrollProgress - 0.3) / 0.3))}, ${Math.round(26 + (255 - 26) * ((scrollProgress - 0.3) / 0.3))}, 1)`; // Transition zone

    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Standings', href: '/standings', icon: Trophy },
        { name: 'Teams', href: '/teams', icon: Users },
        { name: 'Schedule', href: '/schedule', icon: Calendar },
        { name: 'Players', href: '/players', icon: Search },
    ];

    return (
        <nav style={{
            background: 'transparent',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            width: '100%',
            zIndex: 100,
            transition: 'all 0.3s ease'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '4.5rem'
            }}>
                {/* Logo */}
                <Link href="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                }}>
                    <div style={{
                        position: 'relative',
                        width: '180px',
                        height: '50px',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        <img
                            src="/logo__premier.png"
                            alt="UPSL Premier"
                            style={{
                                height: '100%',
                                width: 'auto',
                                objectFit: 'contain'
                            }}
                        />
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                style={{
                                    color: isActive ? textColor : (scrollProgress < 0.3 ? 'rgba(26,26,26,0.7)' : 'rgba(255,255,255,0.7)'),
                                    fontWeight: isActive ? 600 : 500,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.3s ease'
                                }}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Auth / Mobile Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link href="/admin" className="btn btn-primary" style={{ padding: '0.4rem 1.25rem', fontSize: '0.8rem' }}>
                        Admin Portal
                    </Link>

                    <button
                        className="mobile-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: textColor,
                            cursor: 'pointer',
                            display: 'none',
                            transition: 'color 0.3s ease'
                        }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{
                    background: scrollProgress < 0.3 ? 'rgba(240,234,214,0.95)' : 'rgba(26,26,26,0.95)',
                    borderTop: '1px solid var(--border)',
                    padding: '1.5rem',
                    height: '100vh',
                    position: 'absolute',
                    width: '100%',
                    left: 0,
                    backdropFilter: 'blur(8px)',
                    transition: 'background 0.3s ease'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '0.75rem',
                                    color: pathname === item.href ? textColor : (scrollProgress < 0.3 ? 'rgba(26,26,26,0.7)' : 'rgba(255,255,255,0.7)'),
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    transition: 'color 0.3s ease'
                                }}
                            >
                                {item.icon && <item.icon size={20} />}
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
        </nav>
    );
}
