'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MapPin, Users, Trophy, ChevronRight } from 'lucide-react';
import { UPSL_TEAMS, FEATURED_PLAYERS } from '@/lib/mockData';

export default function TeamDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id } = use(params);
    const [activeTab, setActiveTab] = useState<'overview' | 'squad' | 'stats'>('overview');

    // Find team by id
    const team = UPSL_TEAMS.find(t => t.id === id) || UPSL_TEAMS[0];
    const teamPlayers = FEATURED_PLAYERS.filter(p => p.team === team.name);
    const gd = team.stats.goalsFor - team.stats.goalsAgainst;

    // Calculate position in standings
    const sortedTeams = [...UPSL_TEAMS].sort((a, b) => b.stats.points - a.stats.points);
    const position = sortedTeams.findIndex(t => t.id === team.id) + 1;

    const getFormColor = (result: string) => {
        if (result === 'W') return '#10b981';
        if (result === 'L') return '#ef4444';
        return '#f59e0b';
    };

    return (
        <div style={{ paddingBottom: '80px' }}>

            {/* Hero Header */}
            <div style={{
                background: `linear-gradient(135deg, #E03A2E40, #0a0a0a)`,
                padding: '20px',
                paddingTop: '16px',
                position: 'relative'
            }}>
                {/* Back button */}
                <button
                    onClick={() => router.back()}
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'rgba(0,0,0,0.3)',
                        backdropFilter: 'blur(8px)',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        marginBottom: '20px'
                    }}
                >
                    <ArrowLeft size={20} color="white" />
                </button>

                {/* Team Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <div style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '16px',
                        background: 'white',
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: '2px solid rgba(255,255,255,0.2)'
                    }}>
                        <img
                            src={team.logo}
                            alt={team.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '4px' }}>{team.name}</h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <MapPin size={14} color="rgba(255,255,255,0.5)" />
                            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>{team.location}</span>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '12px'
                }}>
                    <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
                        <p style={{ fontSize: '20px', fontWeight: 700, color: 'white' }}>{position}</p>
                        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Position</p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
                        <p style={{ fontSize: '20px', fontWeight: 700, color: 'white' }}>{team.stats.points}</p>
                        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Points</p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
                        <p style={{ fontSize: '20px', fontWeight: 700, color: 'white' }}>{team.stats.won}</p>
                        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Wins</p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
                        <p style={{ fontSize: '20px', fontWeight: 700, color: gd > 0 ? '#10b981' : gd < 0 ? '#ef4444' : 'white' }}>{gd > 0 ? `+${gd}` : gd}</p>
                        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>GD</p>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '0 20px' }}>
                {(['overview', 'squad', 'stats'] as const).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            flex: 1,
                            padding: '16px',
                            background: 'transparent',
                            border: 'none',
                            color: activeTab === tab ? 'white' : 'rgba(255,255,255,0.5)',
                            fontSize: '14px',
                            fontWeight: 600,
                            textTransform: 'capitalize',
                            cursor: 'pointer',
                            borderBottom: activeTab === tab ? '2px solid #E03A2E' : '2px solid transparent',
                            transition: 'all 0.2s'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div style={{ padding: '20px' }}>

                {activeTab === 'overview' && (
                    <>
                        {/* Form */}
                        <section style={{ marginBottom: '24px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white', marginBottom: '12px' }}>Recent Form</h3>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {team.form.map((result, i) => (
                                    <div key={i} style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '8px',
                                        background: getFormColor(result),
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '16px',
                                        color: 'white',
                                        fontWeight: 700
                                    }}>{result}</div>
                                ))}
                            </div>
                        </section>

                        {/* Club Info */}
                        <section>
                            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white', marginBottom: '12px' }}>Club Info</h3>
                            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>Conference</span>
                                    <span style={{ color: 'white', fontSize: '14px', fontWeight: 500 }}>{team.conference}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>Location</span>
                                    <span style={{ color: 'white', fontSize: '14px', fontWeight: 500 }}>{team.location}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 20px' }}>
                                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>Founded</span>
                                    <span style={{ color: 'white', fontSize: '14px', fontWeight: 500 }}>{team.founded}</span>
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {activeTab === 'squad' && (
                    <section>
                        {teamPlayers.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {teamPlayers.map((player) => (
                                    <Link key={player.id} href={`/players/${player.id}`} style={{ textDecoration: 'none' }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '16px',
                                            background: 'rgba(255,255,255,0.05)',
                                            borderRadius: '12px',
                                            padding: '16px'
                                        }}>
                                            <div style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '50%',
                                                background: 'rgba(255,255,255,0.1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '14px',
                                                color: 'white',
                                                fontWeight: 700
                                            }}>{player.position}</div>
                                            <div style={{ flex: 1 }}>
                                                <p style={{ color: 'white', fontWeight: 600, fontSize: '15px' }}>{player.name}</p>
                                                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>{player.position} • {player.matches} matches</p>
                                            </div>
                                            <ChevronRight size={20} color="rgba(255,255,255,0.3)" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,0.5)' }}>
                                <Users size={40} style={{ marginBottom: '12px', opacity: 0.5 }} />
                                <p>Squad data not available</p>
                            </div>
                        )}
                    </section>
                )}

                {activeTab === 'stats' && (
                    <section>
                        <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden' }}>
                            {[
                                { label: 'Matches Played', value: team.stats.played },
                                { label: 'Wins', value: team.stats.won, color: '#10b981' },
                                { label: 'Draws', value: team.stats.drawn, color: '#f59e0b' },
                                { label: 'Losses', value: team.stats.lost, color: '#ef4444' },
                                { label: 'Goals For', value: team.stats.goalsFor },
                                { label: 'Goals Against', value: team.stats.goalsAgainst },
                                { label: 'Goal Difference', value: gd > 0 ? `+${gd}` : gd, color: gd > 0 ? '#10b981' : gd < 0 ? '#ef4444' : undefined },
                                { label: 'Points', value: team.stats.points, highlight: true },
                            ].map((stat, idx, arr) => (
                                <div key={stat.label} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '16px 20px',
                                    borderBottom: idx < arr.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                                    background: stat.highlight ? 'rgba(224,58,46,0.1)' : 'transparent'
                                }}>
                                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>{stat.label}</span>
                                    <span style={{
                                        color: stat.color || 'white',
                                        fontSize: stat.highlight ? '18px' : '14px',
                                        fontWeight: stat.highlight ? 700 : 600
                                    }}>{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
