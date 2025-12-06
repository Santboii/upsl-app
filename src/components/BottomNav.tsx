'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Trophy, Users, Menu } from 'lucide-react';

export default function BottomNav() {
    const pathname = usePathname();

    const tabs = [
        { name: 'Schedule', href: '/schedule', icon: Calendar },
        { name: 'Teams', href: '/teams', icon: Trophy },
        { name: 'Home', href: '/', icon: null, isCenter: true },
        { name: 'Players', href: '/players', icon: Users },
        { name: 'More', href: '/admin', icon: Menu },
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: '#0a0a0a',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            height: '60px',
            paddingBottom: 'env(safe-area-inset-bottom, 0)',
            zIndex: 100
        }}>
            {tabs.map((tab) => {
                const isActive = pathname === tab.href;
                const Icon = tab.icon;

                // Center tab with UPSL logo
                if (tab.isCenter) {
                    return (
                        <Link
                            key={tab.name}
                            href={tab.href}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                textDecoration: 'none',
                                marginTop: '-20px'
                            }}
                        >
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                background: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                                border: '3px solid #0a0a0a'
                            }}>
                                <img
                                    src="/logo__premier.png"
                                    alt="Home"
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        objectFit: 'contain'
                                    }}
                                />
                            </div>
                        </Link>
                    );
                }

                return (
                    <Link
                        key={tab.name}
                        href={tab.href}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px',
                            color: isActive ? '#E03A2E' : 'rgba(255,255,255,0.5)',
                            textDecoration: 'none',
                            fontSize: '10px',
                            fontWeight: isActive ? 600 : 400,
                            transition: 'color 0.2s',
                            padding: '8px 12px',
                            minWidth: '56px'
                        }}
                    >
                        {Icon && <Icon size={24} strokeWidth={isActive ? 2.5 : 1.5} />}
                        <span>{tab.name}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
