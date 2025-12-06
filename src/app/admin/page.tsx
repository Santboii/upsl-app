'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    User,
    Bell,
    Shield,
    HelpCircle,
    FileText,
    Star,
    Share2,
    LogOut,
    ChevronRight,
    Moon,
    Globe,
    Smartphone
} from 'lucide-react';

export default function MorePage() {
    const { user, signOut } = useAuth();
    const router = useRouter();
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);

    const handleSignOut = async () => {
        await signOut();
        router.push('/');
    };

    return (
        <div style={{ paddingBottom: '80px' }}>

            {/* Header */}
            <header style={{
                padding: '16px 20px',
                position: 'sticky',
                top: 0,
                background: '#0a0a0a',
                zIndex: 50
            }}>
                <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'white' }}>More</h1>
            </header>

            {/* Profile Card */}
            <section style={{ padding: '0 20px 24px' }}>
                <div style={{
                    background: 'linear-gradient(135deg, rgba(224,58,46,0.2), rgba(255,255,255,0.05))',
                    borderRadius: '20px',
                    padding: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    border: '1px solid rgba(224,58,46,0.2)'
                }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        color: 'white',
                        fontWeight: 700
                    }}>
                        {user?.email ? user.email.charAt(0).toUpperCase() : 'G'}
                    </div>
                    <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '18px', fontWeight: 600, color: 'white', marginBottom: '4px' }}>
                            {user?.email || 'Guest User'}
                        </p>
                        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                            {user ? 'Premium Member' : 'Sign in to sync your data'}
                        </p>
                    </div>
                    <ChevronRight size={20} color="rgba(255,255,255,0.3)" />
                </div>
            </section>

            {/* Settings Sections */}
            <section style={{ padding: '0 20px' }}>

                {/* Preferences */}
                <div style={{ marginBottom: '24px' }}>
                    <p style={{
                        fontSize: '12px',
                        color: 'rgba(255,255,255,0.4)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '12px',
                        paddingLeft: '4px'
                    }}>Preferences</p>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        overflow: 'hidden'
                    }}>
                        {/* Notifications Toggle */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '16px 20px',
                            borderBottom: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <Bell size={20} color="#E03A2E" style={{ marginRight: '16px' }} />
                            <span style={{ flex: 1, color: 'white', fontSize: '15px' }}>Push Notifications</span>
                            <button
                                onClick={() => setNotifications(!notifications)}
                                style={{
                                    width: '50px',
                                    height: '30px',
                                    borderRadius: '15px',
                                    background: notifications ? '#E03A2E' : 'rgba(255,255,255,0.2)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    transition: 'background 0.2s'
                                }}
                            >
                                <div style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    position: 'absolute',
                                    top: '3px',
                                    left: notifications ? '23px' : '3px',
                                    transition: 'left 0.2s'
                                }} />
                            </button>
                        </div>

                        {/* Dark Mode Toggle */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '16px 20px',
                            borderBottom: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <Moon size={20} color="#E03A2E" style={{ marginRight: '16px' }} />
                            <span style={{ flex: 1, color: 'white', fontSize: '15px' }}>Dark Mode</span>
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                style={{
                                    width: '50px',
                                    height: '30px',
                                    borderRadius: '15px',
                                    background: darkMode ? '#E03A2E' : 'rgba(255,255,255,0.2)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    transition: 'background 0.2s'
                                }}
                            >
                                <div style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    position: 'absolute',
                                    top: '3px',
                                    left: darkMode ? '23px' : '3px',
                                    transition: 'left 0.2s'
                                }} />
                            </button>
                        </div>

                        {/* Language */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '16px 20px'
                        }}>
                            <Globe size={20} color="#E03A2E" style={{ marginRight: '16px' }} />
                            <span style={{ flex: 1, color: 'white', fontSize: '15px' }}>Language</span>
                            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginRight: '8px' }}>English</span>
                            <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
                        </div>
                    </div>
                </div>

                {/* Support */}
                <div style={{ marginBottom: '24px' }}>
                    <p style={{
                        fontSize: '12px',
                        color: 'rgba(255,255,255,0.4)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '12px',
                        paddingLeft: '4px'
                    }}>Support</p>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        overflow: 'hidden'
                    }}>
                        <MenuItem icon={HelpCircle} label="Help Center" />
                        <MenuItem icon={FileText} label="Terms of Service" />
                        <MenuItem icon={Shield} label="Privacy Policy" />
                        <MenuItem icon={Star} label="Rate App" showBorder={false} />
                    </div>
                </div>

                {/* Share & Connect */}
                <div style={{ marginBottom: '24px' }}>
                    <p style={{
                        fontSize: '12px',
                        color: 'rgba(255,255,255,0.4)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '12px',
                        paddingLeft: '4px'
                    }}>Connect</p>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        overflow: 'hidden'
                    }}>
                        <MenuItem icon={Share2} label="Share App" />
                        <MenuItem icon={Smartphone} label="Install App" badge="PWA" showBorder={false} />
                    </div>
                </div>

                {/* Sign Out */}
                <button
                    onClick={handleSignOut}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '16px',
                        background: 'rgba(239,68,68,0.1)',
                        border: '1px solid rgba(239,68,68,0.2)',
                        borderRadius: '16px',
                        color: '#ef4444',
                        fontSize: '15px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        marginBottom: '24px'
                    }}
                >
                    <LogOut size={18} />
                    Sign Out
                </button>

                {/* App Info */}
                <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
                    <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>UPSL Premier v1.0.0</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)', marginTop: '4px' }}>© 2024 UPSL Premier League</p>
                </div>
            </section>
        </div>
    );
}

// Reusable menu item component
function MenuItem({
    icon: Icon,
    label,
    badge,
    showBorder = true
}: {
    icon: any;
    label: string;
    badge?: string;
    showBorder?: boolean;
}) {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px 20px',
            borderBottom: showBorder ? '1px solid rgba(255,255,255,0.05)' : 'none',
            cursor: 'pointer'
        }}>
            <Icon size={20} color="#E03A2E" style={{ marginRight: '16px' }} />
            <span style={{ flex: 1, color: 'white', fontSize: '15px' }}>{label}</span>
            {badge && (
                <span style={{
                    background: 'rgba(224,58,46,0.2)',
                    color: '#E03A2E',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 600,
                    marginRight: '8px'
                }}>{badge}</span>
            )}
            <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
        </div>
    );
}
