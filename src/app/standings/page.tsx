'use client';

import { useState } from 'react';
import { ChevronRight, Trophy, Info } from 'lucide-react';
import { getStandings, UPSL_TEAMS } from '@/lib/mockData';
import Link from 'next/link';

export default function StandingsPage() {
    const [showStats, setShowStats] = useState(false);
    const standings = getStandings();

    const getPositionStyle = (pos: number) => {
        if (pos <= 2) return { bg: 'rgba(16,185,129,0.15)', border: '#10b981' }; // Promotion
        if (pos >= standings.length - 1) return { bg: 'rgba(239,68,68,0.15)', border: '#ef4444' }; // Relegation
        return { bg: 'transparent', border: 'transparent' };
    };

    const getFormColor = (result: string) => {
        if (result === 'W') return '#10b981';
        if (result === 'L') return '#ef4444';
        return '#f59e0b';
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '4px' }}>Standings</h1>
                        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>UPSL NorCal Premier • 2025</p>
                    </div>
                    <button
                        onClick={() => setShowStats(!showStats)}
                        style={{
                            padding: '8px 12px',
                            borderRadius: '8px',
                            border: 'none',
                            background: showStats ? '#E03A2E' : 'rgba(255,255,255,0.1)',
                            color: 'white',
                            fontSize: '13px',
                            fontWeight: 500,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                    >
                        <Info size={14} />
                        {showStats ? 'Simple' : 'Full'}
                    </button>
                </div>
            </header>

            {/* Legend */}
            <div style={{
                display: 'flex',
                gap: '16px',
                padding: '12px 20px',
                borderBottom: '1px solid rgba(255,255,255,0.05)'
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

            {/* Table Header */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: showStats ? '24px 1fr 32px 32px 32px 32px 36px 40px' : '24px 1fr 40px 80px',
                gap: '8px',
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.03)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                fontSize: '11px',
                color: 'rgba(255,255,255,0.4)',
                fontWeight: 600,
                textTransform: 'uppercase'
            }}>
                <span>#</span>
                <span>Team</span>
                {showStats ? (
                    <>
                        <span style={{ textAlign: 'center' }}>P</span>
                        <span style={{ textAlign: 'center' }}>W</span>
                        <span style={{ textAlign: 'center' }}>D</span>
                        <span style={{ textAlign: 'center' }}>L</span>
                        <span style={{ textAlign: 'center' }}>GD</span>
                        <span style={{ textAlign: 'center' }}>Pts</span>
                    </>
                ) : (
                    <>
                        <span style={{ textAlign: 'center' }}>Pts</span>
                        <span style={{ textAlign: 'right' }}>Form</span>
                    </>
                )}
            </div>

            {/* Team Rows */}
            <div>
                {standings.map((team, idx) => {
                    const pos = idx + 1;
                    const style = getPositionStyle(pos);
                    const gd = team.stats.goalsFor - team.stats.goalsAgainst;

                    return (
                        <Link key={team.id} href={`/teams/${team.id}`} style={{ textDecoration: 'none' }}>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: showStats ? '24px 1fr 32px 32px 32px 32px 36px 40px' : '24px 1fr 40px 80px',
                                gap: '8px',
                                padding: '16px 20px',
                                alignItems: 'center',
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                background: style.bg,
                                borderLeft: `3px solid ${style.border}`,
                                transition: 'background 0.2s'
                            }}>
                                {/* Position */}
                                <span style={{
                                    fontSize: '14px',
                                    fontWeight: 700,
                                    color: pos <= 2 ? '#10b981' : pos >= standings.length - 1 ? '#ef4444' : 'white'
                                }}>{pos}</span>

                                {/* Team */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '36px',
                                        height: '36px',
                                        borderRadius: '8px',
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
                                        fontSize: '15px',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap'
                                    }}>{team.name}</span>
                                </div>

                                {showStats ? (
                                    <>
                                        <span style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{team.stats.played}</span>
                                        <span style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{team.stats.won}</span>
                                        <span style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{team.stats.drawn}</span>
                                        <span style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{team.stats.lost}</span>
                                        <span style={{
                                            textAlign: 'center',
                                            fontSize: '14px',
                                            fontWeight: 500,
                                            color: gd > 0 ? '#10b981' : gd < 0 ? '#ef4444' : 'rgba(255,255,255,0.6)'
                                        }}>{gd > 0 ? `+${gd}` : gd}</span>
                                        <span style={{ textAlign: 'center', color: 'white', fontWeight: 700, fontSize: '16px' }}>{team.stats.points}</span>
                                    </>
                                ) : (
                                    <>
                                        <span style={{ textAlign: 'center', color: 'white', fontWeight: 700, fontSize: '18px' }}>{team.stats.points}</span>
                                        <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
                                            {team.form.slice(-5).map((result, i) => (
                                                <div key={i} style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '3px',
                                                    background: getFormColor(result),
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '8px',
                                                    color: 'white',
                                                    fontWeight: 700
                                                }}>{result}</div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Top Scorer & Stats Banner */}
            <section style={{ padding: '24px 20px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px'
                }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <Trophy size={16} color="#FFD700" />
                            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', textTransform: 'uppercase' }}>Top Team</span>
                        </div>
                        <p style={{ color: 'white', fontWeight: 600, fontSize: '15px' }}>FC Folsom</p>
                        <p style={{ color: '#10b981', fontWeight: 700, fontSize: '20px' }}>52 goals</p>
                    </div>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <Trophy size={16} color="#10b981" />
                            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', textTransform: 'uppercase' }}>Best Record</span>
                        </div>
                        <p style={{ color: 'white', fontWeight: 600, fontSize: '15px' }}>FC Folsom</p>
                        <p style={{ color: '#10b981', fontWeight: 700, fontSize: '20px' }}>9W 1D 0L</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
