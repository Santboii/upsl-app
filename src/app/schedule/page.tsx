'use client';

import { useState } from 'react';
import { MapPin, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { SCHEDULE_DATA } from '@/lib/mockData';

const DATES = ['All', 'Jan 11', 'Jan 12', 'Jan 18', 'Jan 19'];

export default function SchedulePage() {
    const [activeDate, setActiveDate] = useState('All');
    const [activeFilter, setActiveFilter] = useState('all');

    const filters = ['all', 'live', 'upcoming', 'completed'];

    const filteredMatches = SCHEDULE_DATA.filter(match => {
        const matchesDate = activeDate === 'All' || match.dateLabel.includes(activeDate);
        const matchesFilter = activeFilter === 'all' || match.status === activeFilter;
        return matchesDate && matchesFilter;
    });

    const liveMatch = SCHEDULE_DATA.find(m => m.status === 'live');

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
                <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '4px' }}>Schedule</h1>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>UPSL Premier • Arizona</p>
            </header>

            {/* Live Match Banner */}
            {liveMatch && (
                <div style={{
                    margin: '0 20px 16px',
                    background: 'linear-gradient(135deg, rgba(224,58,46,0.2), rgba(224,58,46,0.05))',
                    border: '1px solid rgba(224,58,46,0.3)',
                    borderRadius: '16px',
                    padding: '20px'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginBottom: '16px'
                    }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: '#E03A2E',
                            animation: 'pulse 1.5s infinite'
                        }} />
                        <span style={{ color: '#E03A2E', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase' }}>Live Now</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ textAlign: 'center', flex: 1 }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: 'white',
                                margin: '0 auto 8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden'
                            }}>
                                <img
                                    src={liveMatch.homeTeam.logo}
                                    alt={liveMatch.homeTeam.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <p style={{ fontSize: '13px', color: 'white', fontWeight: 500 }}>{liveMatch.homeTeam.name}</p>
                        </div>

                        <div style={{ padding: '0 16px', textAlign: 'center' }}>
                            <p style={{ fontSize: '32px', fontWeight: 700, color: 'white' }}>
                                {liveMatch.homeScore} - {liveMatch.awayScore}
                            </p>
                            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>45'</p>
                        </div>

                        <div style={{ textAlign: 'center', flex: 1 }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: 'white',
                                margin: '0 auto 8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden'
                            }}>
                                <img
                                    src={liveMatch.awayTeam.logo}
                                    alt={liveMatch.awayTeam.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <p style={{ fontSize: '13px', color: 'white', fontWeight: 500 }}>{liveMatch.awayTeam.name}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Date Selector */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0 20px',
                marginBottom: '12px'
            }}>
                <button style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                }}>
                    <ChevronLeft size={18} color="rgba(255,255,255,0.5)" />
                </button>

                <div className="date-scroll" style={{
                    display: 'flex',
                    gap: '8px',
                    flex: 1,
                    overflowX: 'auto',
                    WebkitOverflowScrolling: 'touch',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                }}>
                    {DATES.map((date) => (
                        <button
                            key={date}
                            onClick={() => setActiveDate(date)}
                            style={{
                                padding: '10px 16px',
                                borderRadius: '12px',
                                border: 'none',
                                background: activeDate === date ? 'white' : 'rgba(255,255,255,0.08)',
                                color: activeDate === date ? '#0a0a0a' : 'rgba(255,255,255,0.7)',
                                fontSize: '14px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.2s'
                            }}
                        >
                            {date}
                        </button>
                    ))}
                </div>

                <button style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                }}>
                    <ChevronRight size={18} color="rgba(255,255,255,0.5)" />
                </button>
            </div>

            {/* Filter Pills */}
            <div style={{
                display: 'flex',
                gap: '8px',
                padding: '8px 20px 16px',
                overflowX: 'auto',
                WebkitOverflowScrolling: 'touch'
            }}>
                {filters.map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        style={{
                            padding: '8px 14px',
                            borderRadius: '20px',
                            border: 'none',
                            background: activeFilter === filter ? '#E03A2E' : 'rgba(255,255,255,0.08)',
                            color: activeFilter === filter ? 'white' : 'rgba(255,255,255,0.7)',
                            fontSize: '13px',
                            fontWeight: 500,
                            textTransform: 'capitalize',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            transition: 'all 0.2s'
                        }}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Match Cards */}
            <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredMatches.map((match) => (
                    <div key={match.id} style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '20px',
                        border: match.status === 'live' ? '1px solid rgba(224,58,46,0.3)' : '1px solid transparent'
                    }}>
                        {/* Date & Time Header */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '16px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Clock size={14} color="rgba(255,255,255,0.5)" />
                                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>
                                    {match.dateLabel} • {match.time}
                                </span>
                            </div>
                            <span style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                                padding: '4px 8px',
                                borderRadius: '6px',
                                background: match.status === 'live' ? 'rgba(224,58,46,0.2)' :
                                    match.status === 'completed' ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.1)',
                                color: match.status === 'live' ? '#E03A2E' :
                                    match.status === 'completed' ? '#10b981' : 'rgba(255,255,255,0.7)'
                            }}>
                                {match.status === 'live' ? 'Live' : match.status === 'completed' ? 'FT' : 'Upcoming'}
                            </span>
                        </div>

                        {/* Teams */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '16px',
                            marginBottom: '16px'
                        }}>
                            {/* Home Team */}
                            <div style={{ flex: 1, textAlign: 'center' }}>
                                <div style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 8px',
                                    flexShrink: 0,
                                    overflow: 'hidden'
                                }}>
                                    <img
                                        src={match.homeTeam.logo}
                                        alt={match.homeTeam.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <p style={{
                                    color: 'white',
                                    fontWeight: 600,
                                    fontSize: '13px',
                                    lineHeight: 1.3,
                                    overflow: 'hidden',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical'
                                }}>{match.homeTeam.name}</p>
                            </div>

                            {/* Score / VS */}
                            <div style={{
                                textAlign: 'center',
                                minWidth: '60px',
                                flexShrink: 0
                            }}>
                                {match.homeScore !== null ? (
                                    <p style={{ fontSize: '22px', fontWeight: 700, color: 'white' }}>
                                        {match.homeScore} - {match.awayScore}
                                    </p>
                                ) : (
                                    <p style={{
                                        fontSize: '12px',
                                        color: 'rgba(255,255,255,0.4)',
                                        fontWeight: 500,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em'
                                    }}>vs</p>
                                )}
                            </div>

                            {/* Away Team */}
                            <div style={{ flex: 1, textAlign: 'center' }}>
                                <div style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 8px',
                                    flexShrink: 0,
                                    overflow: 'hidden'
                                }}>
                                    <img
                                        src={match.awayTeam.logo}
                                        alt={match.awayTeam.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <p style={{
                                    color: 'white',
                                    fontWeight: 600,
                                    fontSize: '13px',
                                    lineHeight: 1.3,
                                    overflow: 'hidden',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical'
                                }}>{match.awayTeam.name}</p>
                            </div>
                        </div>

                        {/* Venue */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            paddingTop: '12px',
                            borderTop: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <MapPin size={14} color="rgba(255,255,255,0.4)" />
                            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>{match.venue}</span>
                        </div>
                    </div>
                ))}

                {filteredMatches.length === 0 && (
                    <div style={{
                        textAlign: 'center',
                        padding: '48px 20px',
                        color: 'rgba(255,255,255,0.5)'
                    }}>
                        <p>No matches found</p>
                    </div>
                )}
            </div>

            <style jsx>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
                .date-scroll::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
}
