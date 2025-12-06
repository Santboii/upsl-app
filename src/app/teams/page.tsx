'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Trophy, Users, Search } from 'lucide-react';
import { UPSL_TEAMS, getStandings } from '@/lib/mockData';

export default function TeamsPage() {
    const [activeTab, setActiveTab] = useState<'teams' | 'standings'>('teams');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredTeams = UPSL_TEAMS.filter(team =>
        team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        team.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        team.shortName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const standings = getStandings().slice(0, 6);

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
                <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Teams</h1>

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
                        placeholder="Search teams..."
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

            {/* Tab Navigation */}
            <div style={{
                display: 'flex',
                margin: '0 20px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '4px',
                marginBottom: '20px'
            }}>
                <button
                    onClick={() => setActiveTab('teams')}
                    style={{
                        flex: 1,
                        padding: '12px',
                        background: activeTab === 'teams' ? '#E03A2E' : 'transparent',
                        border: 'none',
                        borderRadius: '8px',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'background 0.2s'
                    }}
                >
                    <Users size={18} />
                    All Teams
                </button>
                <button
                    onClick={() => setActiveTab('standings')}
                    style={{
                        flex: 1,
                        padding: '12px',
                        background: activeTab === 'standings' ? '#E03A2E' : 'transparent',
                        border: 'none',
                        borderRadius: '8px',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'background 0.2s'
                    }}
                >
                    <Trophy size={18} />
                    Standings
                </button>
            </div>

            {/* Content */}
            <div style={{ padding: '0 20px' }}>

                {activeTab === 'teams' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {filteredTeams.length > 0 ? filteredTeams.map((team) => (
                            <Link key={team.id} href={`/teams/${team.id}`} style={{ textDecoration: 'none' }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    background: 'rgba(255,255,255,0.05)',
                                    borderRadius: '16px',
                                    padding: '16px',
                                    transition: 'background 0.2s'
                                }}>
                                    {/* Team Badge */}
                                    <div style={{
                                        width: '52px',
                                        height: '52px',
                                        borderRadius: '12px',
                                        background: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        overflow: 'hidden'
                                    }}>
                                        <img
                                            src={team.logo}
                                            alt={team.name}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>

                                    {/* Team Info */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p style={{
                                            color: 'white',
                                            fontWeight: 600,
                                            fontSize: '16px',
                                            marginBottom: '4px',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap'
                                        }}>{team.name}</p>
                                        <p style={{
                                            color: 'rgba(255,255,255,0.5)',
                                            fontSize: '13px'
                                        }}>{team.location} • {team.conference}</p>
                                    </div>

                                    <ChevronRight size={20} color="rgba(255,255,255,0.3)" />
                                </div>
                            </Link>
                        )) : (
                            <div style={{
                                textAlign: 'center',
                                padding: '48px 20px',
                                color: 'rgba(255,255,255,0.5)'
                            }}>
                                <Users size={40} style={{ marginBottom: '12px', opacity: 0.5 }} />
                                <p>No teams found for "{searchQuery}"</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'standings' && (
                    <>
                        {/* Legend */}
                        <div style={{
                            display: 'flex',
                            gap: '16px',
                            marginBottom: '16px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#10b981' }} />
                                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Promotion</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#ef4444' }} />
                                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Relegation</span>
                            </div>
                        </div>

                        {/* Standings Table Header */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '28px 1fr 40px 40px 44px',
                            gap: '8px',
                            padding: '12px 16px',
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: '12px 12px 0 0',
                            fontSize: '11px',
                            color: 'rgba(255,255,255,0.4)',
                            fontWeight: 600,
                            textTransform: 'uppercase'
                        }}>
                            <span>#</span>
                            <span>Team</span>
                            <span style={{ textAlign: 'center' }}>P</span>
                            <span style={{ textAlign: 'center' }}>GD</span>
                            <span style={{ textAlign: 'center' }}>Pts</span>
                        </div>

                        {/* Standings Rows */}
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '0 0 12px 12px',
                            overflow: 'hidden'
                        }}>
                            {standings.map((team, idx) => {
                                const pos = idx + 1;
                                const isPromotion = pos <= 2;
                                const isRelegation = pos >= standings.length;
                                const gd = team.stats.goalsFor - team.stats.goalsAgainst;

                                return (
                                    <Link key={team.id} href={`/teams/${team.id}`} style={{ textDecoration: 'none' }}>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '28px 1fr 40px 40px 44px',
                                            gap: '8px',
                                            padding: '14px 16px',
                                            alignItems: 'center',
                                            borderBottom: idx < standings.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                                            borderLeft: `3px solid ${isPromotion ? '#10b981' : isRelegation ? '#ef4444' : 'transparent'}`,
                                            background: isPromotion ? 'rgba(16,185,129,0.05)' : isRelegation ? 'rgba(239,68,68,0.05)' : 'transparent'
                                        }}>
                                            <span style={{
                                                fontSize: '14px',
                                                fontWeight: 700,
                                                color: isPromotion ? '#10b981' : isRelegation ? '#ef4444' : 'white'
                                            }}>{pos}</span>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '6px',
                                                    background: 'white',
                                                    overflow: 'hidden',
                                                    flexShrink: 0
                                                }}>
                                                    <img
                                                        src={team.logo}
                                                        alt={team.name}
                                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                    />
                                                </div>
                                                <span style={{
                                                    color: 'white',
                                                    fontWeight: 600,
                                                    fontSize: '14px',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap'
                                                }}>{team.name}</span>
                                            </div>

                                            <span style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{team.stats.played}</span>
                                            <span style={{
                                                textAlign: 'center',
                                                fontSize: '14px',
                                                fontWeight: 500,
                                                color: gd > 0 ? '#10b981' : gd < 0 ? '#ef4444' : 'rgba(255,255,255,0.6)'
                                            }}>{gd > 0 ? `+${gd}` : gd}</span>
                                            <span style={{ textAlign: 'center', color: 'white', fontWeight: 700, fontSize: '16px' }}>{team.stats.points}</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* View Full Table Link */}
                        <Link href="/standings" style={{ textDecoration: 'none' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                padding: '16px',
                                marginTop: '16px',
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '12px',
                                color: '#E03A2E',
                                fontSize: '14px',
                                fontWeight: 600
                            }}>
                                View Full Standings
                                <ChevronRight size={18} />
                            </div>
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}
