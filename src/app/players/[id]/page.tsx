'use client';

import { use } from 'react';
import { FEATURED_PLAYERS } from '@/lib/mockData';
import { notFound, useRouter } from 'next/navigation';
import { ArrowLeft, Target, Clock, Users, Award, Flame, Shield } from 'lucide-react';

export default function PlayerDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const player = FEATURED_PLAYERS.find(p => p.id === id);
    const playerRank = FEATURED_PLAYERS.findIndex(p => p.id === id) + 1;

    if (!player) {
        return notFound();
    }

    const jerseyNumber = Math.floor(Math.random() * 99) + 1;

    return (
        <div style={{ paddingBottom: '80px' }}>

            {/* Hero Header with Image */}
            <div style={{
                position: 'relative',
                height: '320px',
                background: `url(${player.image}) center top/cover`,
            }}>
                {/* Gradient overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(10,10,10,0.8) 70%, #0a0a0a 100%)'
                }} />

                {/* Back button */}
                <button
                    onClick={() => router.back()}
                    style={{
                        position: 'absolute',
                        top: '16px',
                        left: '16px',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(8px)',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        zIndex: 10
                    }}
                >
                    <ArrowLeft size={20} color="white" />
                </button>

                {/* Player Info Overlay */}
                <div style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '20px',
                    right: '20px',
                    zIndex: 5
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '8px'
                    }}>
                        <span style={{
                            background: '#E03A2E',
                            color: 'white',
                            padding: '4px 12px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: 600
                        }}>{player.position}</span>
                        <span style={{
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: '14px',
                            fontWeight: 600
                        }}>#{jerseyNumber}</span>
                    </div>
                    <h1 style={{
                        fontSize: '28px',
                        fontWeight: 700,
                        color: 'white',
                        marginBottom: '4px'
                    }}>{player.name}</h1>
                    <p style={{
                        fontSize: '16px',
                        color: 'rgba(255,255,255,0.7)'
                    }}>{player.team}</p>
                </div>
            </div>

            {/* Quick Stats Row */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1px',
                background: 'rgba(255,255,255,0.1)',
                margin: '0 20px',
                borderRadius: '16px',
                overflow: 'hidden',
                marginTop: '-40px',
                position: 'relative',
                zIndex: 10
            }}>
                <div style={{
                    background: '#0a0a0a',
                    padding: '20px 16px',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '28px', fontWeight: 700, color: '#10b981' }}>{player.rating}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginTop: '4px' }}>Rating</p>
                </div>
                <div style={{
                    background: '#0a0a0a',
                    padding: '20px 16px',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '28px', fontWeight: 700, color: 'white' }}>{player.goals}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginTop: '4px' }}>Goals</p>
                </div>
                <div style={{
                    background: '#0a0a0a',
                    padding: '20px 16px',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '28px', fontWeight: 700, color: 'white' }}>{player.matches}</p>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginTop: '4px' }}>Matches</p>
                </div>
            </div>

            {/* Season Performance */}
            <section style={{ padding: '24px 20px' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '16px'
                }}>
                    <Flame size={20} color="#E03A2E" />
                    <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>Season Performance</h2>
                </div>

                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '16px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '16px 20px',
                        borderBottom: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Clock size={18} color="rgba(255,255,255,0.5)" />
                            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>Minutes Played</span>
                        </div>
                        <span style={{ color: 'white', fontWeight: 600, fontSize: '15px' }}>{player.minutes}'</span>
                    </div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '16px 20px',
                        borderBottom: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Target size={18} color="rgba(255,255,255,0.5)" />
                            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>Goals per Match</span>
                        </div>
                        <span style={{ color: '#10b981', fontWeight: 600, fontSize: '15px' }}>{(player.goals / player.matches).toFixed(2)}</span>
                    </div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '16px 20px'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Users size={18} color="rgba(255,255,255,0.5)" />
                            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>League Rank</span>
                        </div>
                        <span style={{
                            color: playerRank <= 3 ? '#FFD700' : 'white',
                            fontWeight: 600,
                            fontSize: '15px'
                        }}>#{playerRank}</span>
                    </div>
                </div>
            </section>

            {/* Physical Profile */}
            <section style={{ padding: '0 20px 24px' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '16px'
                }}>
                    <Award size={20} color="#E03A2E" />
                    <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>Physical Profile</h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '12px'
                }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px'
                    }}>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '4px' }}>Height</p>
                        <p style={{ color: 'white', fontSize: '20px', fontWeight: 600 }}>{player.height}</p>
                    </div>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px'
                    }}>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '4px' }}>Weight</p>
                        <p style={{ color: 'white', fontSize: '20px', fontWeight: 600 }}>{player.weight}</p>
                    </div>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px'
                    }}>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '4px' }}>Age</p>
                        <p style={{ color: 'white', fontSize: '20px', fontWeight: 600 }}>{player.age} years</p>
                    </div>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px'
                    }}>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '4px' }}>Preferred Foot</p>
                        <p style={{ color: 'white', fontSize: '20px', fontWeight: 600 }}>{player.foot}</p>
                    </div>
                </div>
            </section>

            {/* Discipline */}
            <section style={{ padding: '0 20px 24px' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '16px'
                }}>
                    <Shield size={20} color="#E03A2E" />
                    <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>Discipline</h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '12px'
                }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px'
                    }}>
                        <div style={{
                            width: '24px',
                            height: '36px',
                            background: '#FFD700',
                            borderRadius: '4px'
                        }} />
                        <div>
                            <p style={{ color: 'white', fontSize: '24px', fontWeight: 700 }}>{player.yellowCards}</p>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Yellow Cards</p>
                        </div>
                    </div>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px'
                    }}>
                        <div style={{
                            width: '24px',
                            height: '36px',
                            background: '#E03A2E',
                            borderRadius: '4px'
                        }} />
                        <div>
                            <p style={{ color: 'white', fontSize: '24px', fontWeight: 700 }}>{player.redCards}</p>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Red Cards</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
