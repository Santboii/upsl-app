'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, ChevronRight, Trophy } from 'lucide-react';
import { FEATURED_PLAYERS } from '@/lib/mockData';

export default function PlayersPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    const filters = ['all', 'forward', 'midfielder', 'defender', 'goalkeeper'];

    // Map position abbreviations to categories
    const getPositionCategory = (pos: string) => {
        const posUpper = pos.toUpperCase();
        if (['GK'].includes(posUpper)) return 'goalkeeper';
        if (['CB', 'LB', 'RB', 'LWB', 'RWB'].includes(posUpper)) return 'defender';
        if (['CM', 'CDM', 'CAM', 'LM', 'RM'].includes(posUpper)) return 'midfielder';
        if (['ST', 'FW', 'CF', 'LW', 'RW'].includes(posUpper)) return 'forward';
        return 'other';
    };

    const filteredPlayers = FEATURED_PLAYERS.filter(player => {
        const matchesSearch = player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            player.team.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'all' || getPositionCategory(player.position) === activeFilter;
        return matchesSearch && matchesFilter;
    });

    // Sort by goals to get actual top scorers
    const topThree = [...FEATURED_PLAYERS].sort((a, b) => b.goals - a.goals).slice(0, 3);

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
                <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Players</h1>

                {/* Search Bar */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    padding: '12px 16px'
                }}>
                    <Search size={20} color="rgba(255,255,255,0.5)" />
                    <input
                        type="text"
                        placeholder="Search players, teams..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            outline: 'none',
                            color: 'white',
                            fontSize: '16px',
                            width: '100%',
                            fontFamily: 'inherit'
                        }}
                    />
                </div>
            </header>

            {/* Filter Pills */}
            <div style={{
                display: 'flex',
                gap: '8px',
                padding: '12px 20px',
                overflowX: 'auto',
                WebkitOverflowScrolling: 'touch'
            }}>
                {filters.map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '20px',
                            border: 'none',
                            background: activeFilter === filter ? '#E03A2E' : 'rgba(255,255,255,0.08)',
                            color: activeFilter === filter ? 'white' : 'rgba(255,255,255,0.7)',
                            fontSize: '14px',
                            fontWeight: 500,
                            textTransform: 'capitalize',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            transition: 'all 0.2s'
                        }}
                    >
                        {filter === 'all' ? 'All' : filter}
                    </button>
                ))}
            </div>

            {/* Top 3 Podium */}
            <section style={{ padding: '24px 20px' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '16px'
                }}>
                    <Trophy size={20} color="#FFD700" />
                    <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>Top Scorers</h2>
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    gap: '8px',
                    marginBottom: '8px'
                }}>
                    {/* 2nd Place */}
                    <Link href={`/players/${topThree[1]?.id}`} style={{ textDecoration: 'none', flex: 1 }}>
                        <div style={{
                            background: 'linear-gradient(to bottom, rgba(192,192,192,0.2), rgba(255,255,255,0.05))',
                            borderRadius: '16px',
                            padding: '16px 12px',
                            textAlign: 'center',
                            border: '1px solid rgba(192,192,192,0.3)'
                        }}>
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                background: `url(${topThree[1]?.image}) center/cover`,
                                margin: '0 auto 8px',
                                border: '3px solid #C0C0C0'
                            }} />
                            <div style={{
                                background: '#C0C0C0',
                                color: '#000',
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                fontWeight: 700,
                                margin: '-20px auto 8px'
                            }}>2</div>
                            <p style={{ fontSize: '13px', fontWeight: 600, color: 'white', marginBottom: '2px' }}>{topThree[1]?.name.split(' ').pop()}</p>
                            <p style={{ fontSize: '18px', fontWeight: 700, color: '#C0C0C0' }}>{topThree[1]?.goals}</p>
                        </div>
                    </Link>

                    {/* 1st Place */}
                    <Link href={`/players/${topThree[0]?.id}`} style={{ textDecoration: 'none', flex: 1.2 }}>
                        <div style={{
                            background: 'linear-gradient(to bottom, rgba(255,215,0,0.25), rgba(255,255,255,0.05))',
                            borderRadius: '16px',
                            padding: '20px 12px',
                            textAlign: 'center',
                            border: '1px solid rgba(255,215,0,0.4)',
                            transform: 'translateY(-12px)'
                        }}>
                            <div style={{
                                width: '72px',
                                height: '72px',
                                borderRadius: '50%',
                                background: `url(${topThree[0]?.image}) center/cover`,
                                margin: '0 auto 8px',
                                border: '3px solid #FFD700',
                                boxShadow: '0 0 20px rgba(255,215,0,0.3)'
                            }} />
                            <div style={{
                                background: 'linear-gradient(135deg, #FFD700, #FDB931)',
                                color: '#000',
                                width: '28px',
                                height: '28px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '14px',
                                fontWeight: 700,
                                margin: '-22px auto 8px',
                                boxShadow: '0 2px 8px rgba(255,215,0,0.4)'
                            }}>1</div>
                            <p style={{ fontSize: '14px', fontWeight: 600, color: 'white', marginBottom: '2px' }}>{topThree[0]?.name.split(' ').pop()}</p>
                            <p style={{ fontSize: '22px', fontWeight: 700, color: '#FFD700' }}>{topThree[0]?.goals}</p>
                        </div>
                    </Link>

                    {/* 3rd Place */}
                    <Link href={`/players/${topThree[2]?.id}`} style={{ textDecoration: 'none', flex: 1 }}>
                        <div style={{
                            background: 'linear-gradient(to bottom, rgba(205,127,50,0.2), rgba(255,255,255,0.05))',
                            borderRadius: '16px',
                            padding: '16px 12px',
                            textAlign: 'center',
                            border: '1px solid rgba(205,127,50,0.3)'
                        }}>
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                background: `url(${topThree[2]?.image}) center/cover`,
                                margin: '0 auto 8px',
                                border: '3px solid #CD7F32'
                            }} />
                            <div style={{
                                background: '#CD7F32',
                                color: '#000',
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                fontWeight: 700,
                                margin: '-20px auto 8px'
                            }}>3</div>
                            <p style={{ fontSize: '13px', fontWeight: 600, color: 'white', marginBottom: '2px' }}>{topThree[2]?.name.split(' ').pop()}</p>
                            <p style={{ fontSize: '18px', fontWeight: 700, color: '#CD7F32' }}>{topThree[2]?.goals}</p>
                        </div>
                    </Link>
                </div>
            </section>

            {/* All Players List */}
            <section style={{ padding: '0 20px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '16px' }}>
                    All Players {searchQuery && `(${filteredPlayers.length})`}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {filteredPlayers.map((player, idx) => (
                        <Link key={player.id} href={`/players/${player.id}`} style={{ textDecoration: 'none' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '16px',
                                padding: '16px',
                                transition: 'background 0.2s'
                            }}>
                                {/* Rank */}
                                <div style={{
                                    width: '28px',
                                    textAlign: 'center',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    color: 'rgba(255,255,255,0.5)'
                                }}>
                                    {idx + 1}
                                </div>

                                {/* Avatar */}
                                <div style={{
                                    width: '52px',
                                    height: '52px',
                                    borderRadius: '12px',
                                    background: `url(${player.image}) center/cover`,
                                    flexShrink: 0
                                }} />

                                {/* Info */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        color: 'white',
                                        marginBottom: '4px',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap'
                                    }}>{player.name}</p>
                                    <p style={{
                                        fontSize: '13px',
                                        color: 'rgba(255,255,255,0.5)',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap'
                                    }}>{player.team} • {player.position}</p>
                                </div>

                                {/* Stats */}
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '18px', fontWeight: 700, color: '#10b981' }}>{player.goals}</p>
                                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Goals</p>
                                </div>

                                <ChevronRight size={20} color="rgba(255,255,255,0.3)" />
                            </div>
                        </Link>
                    ))}
                </div>

                {filteredPlayers.length === 0 && (
                    <div style={{
                        textAlign: 'center',
                        padding: '48px 20px',
                        color: 'rgba(255,255,255,0.5)'
                    }}>
                        <p>No players found</p>
                    </div>
                )}
            </section>
        </div>
    );
}
