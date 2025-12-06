'use client';

import Link from 'next/link';
import { ChevronRight, Play, Radio, ExternalLink } from 'lucide-react';
import { FEATURED_PLAYERS, SCHEDULE_DATA, getStandings } from '@/lib/mockData';

// Mock live stream data - set to null when no stream is available
const LIVE_STREAM = {
  isLive: true,
  title: 'FC Folsom vs Placer United',
  platform: 'YouTube',
  url: 'https://youtube.com/live/example',
  viewers: 245
};

// Get top 5 standings from real data
const TOP_STANDINGS = getStandings().slice(0, 5);

export default function Home() {
  // Check if there's a live match from schedule
  const liveMatch = SCHEDULE_DATA.find(m => m.status === 'live');
  const upcomingMatches = SCHEDULE_DATA.filter(m => m.status !== 'completed').slice(0, 5);

  return (
    <div style={{ padding: '16px 0' }}>

      {/* Header */}
      <header style={{
        padding: '16px 20px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <img
          src="/logo__premier.png"
          alt="UPSL Premier"
          style={{ height: '40px', width: 'auto' }}
        />
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>DG</span>
        </div>
      </header>

      {/* Live Stream Banner - Only shows when stream is available */}
      {LIVE_STREAM && LIVE_STREAM.isLive && (
        <section style={{ padding: '0 20px', marginBottom: '24px' }}>
          <a
            href={LIVE_STREAM.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <div style={{
              background: 'linear-gradient(135deg, #E03A2E, #8B0000)',
              borderRadius: '16px',
              padding: '16px 20px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Animated background pulse */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                animation: 'shimmer 2s infinite'
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Live indicator */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(255,255,255,0.2)',
                    padding: '4px 10px',
                    borderRadius: '20px'
                  }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'white',
                      animation: 'pulse 1.5s infinite'
                    }} />
                    <span style={{ color: 'white', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Live Now</span>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>
                    {LIVE_STREAM.viewers} watching
                  </span>
                </div>

                {/* Match title */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <p style={{ color: 'white', fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>
                      {LIVE_STREAM.title}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Radio size={14} color="rgba(255,255,255,0.7)" />
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
                        Watch on {LIVE_STREAM.platform}
                      </span>
                    </div>
                  </div>

                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Play size={24} color="white" fill="white" />
                  </div>
                </div>
              </div>
            </div>
          </a>
        </section>
      )}

      {/* Live/Upcoming Matches Section */}
      <section style={{ marginBottom: '32px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 20px',
          marginBottom: '16px'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>Matches</h2>
          <Link href="/schedule" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#E03A2E',
            fontSize: '14px',
            fontWeight: 500
          }}>
            See All <ChevronRight size={16} />
          </Link>
        </div>

        {/* Horizontal scroll container */}
        <div style={{
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          padding: '0 20px',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none'
        }}>
          {upcomingMatches.map((match) => (
            <div key={match.id} style={{
              minWidth: '280px',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '16px',
              padding: '20px',
              scrollSnapAlign: 'start',
              border: match.status === 'live' ? '1px solid #E03A2E' : '1px solid rgba(255,255,255,0.1)'
            }}>
              {match.status === 'live' && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '12px'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#E03A2E',
                    animation: 'pulse 1.5s infinite'
                  }} />
                  <span style={{ color: '#E03A2E', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase' }}>Live</span>
                </div>
              )}
              {match.status !== 'live' && (
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '12px' }}>{match.time} • {match.dateLabel}</p>
              )}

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
                    <img src={match.homeTeam.logo} alt={match.homeTeam.shortName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <p style={{ fontSize: '12px', color: 'white', fontWeight: 500 }}>{match.homeTeam.shortName}</p>
                </div>

                <div style={{ padding: '0 16px', textAlign: 'center' }}>
                  {match.homeScore !== null ? (
                    <p style={{ fontSize: '24px', fontWeight: 700, color: 'white' }}>
                      {match.homeScore} - {match.awayScore}
                    </p>
                  ) : (
                    <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>vs</p>
                  )}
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
                    <img src={match.awayTeam.logo} alt={match.awayTeam.shortName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <p style={{ fontSize: '12px', color: 'white', fontWeight: 500 }}>{match.awayTeam.shortName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* League Table Preview */}
      <section style={{ marginBottom: '32px', padding: '0 20px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>Standings</h2>
          <Link href="/standings" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#E03A2E',
            fontSize: '14px',
            fontWeight: 500
          }}>
            Full Table <ChevronRight size={16} />
          </Link>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '16px',
          overflow: 'hidden'
        }}>
          {/* Table Header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '32px 1fr 48px 48px',
            padding: '12px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            fontSize: '12px',
            color: 'rgba(255,255,255,0.5)',
            fontWeight: 500
          }}>
            <span>#</span>
            <span>Team</span>
            <span style={{ textAlign: 'center' }}>P</span>
            <span style={{ textAlign: 'center' }}>Pts</span>
          </div>

          {TOP_STANDINGS.map((team, idx) => {
            const pos = idx + 1;
            return (
              <div key={team.id} style={{
                display: 'grid',
                gridTemplateColumns: '32px 1fr 48px 48px',
                padding: '14px 16px',
                alignItems: 'center',
                borderBottom: idx < TOP_STANDINGS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none'
              }}>
                <span style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: pos <= 2 ? '#10b981' : 'white'
                }}>{pos}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: 'white', overflow: 'hidden' }}>
                    <img src={team.logo} alt={team.shortName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <span style={{ fontSize: '14px', color: 'white', fontWeight: 500 }}>{team.name}</span>
                </div>
                <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>{team.stats.played}</span>
                <span style={{ fontSize: '14px', color: 'white', fontWeight: 700, textAlign: 'center' }}>{team.stats.points}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Top Players */}
      <section style={{ marginBottom: '32px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 20px',
          marginBottom: '16px'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>Top Players</h2>
          <Link href="/players" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#E03A2E',
            fontSize: '14px',
            fontWeight: 500
          }}>
            See All <ChevronRight size={16} />
          </Link>
        </div>

        {/* Horizontal scroll */}
        <div style={{
          display: 'flex',
          gap: '16px',
          overflowX: 'auto',
          padding: '0 24px',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch'
        }}>
          {FEATURED_PLAYERS.slice(0, 5).map((player, idx) => (
            <Link key={player.id} href={`/players/${player.id}`} style={{ textDecoration: 'none' }}>
              <div style={{
                minWidth: '140px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '16px',
                overflow: 'hidden',
                scrollSnapAlign: 'start'
              }}>
                <div style={{
                  height: '120px',
                  background: `url(${player.image}) center/cover`,
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    background: idx === 0 ? '#FFD700' : idx === 1 ? '#C0C0C0' : idx === 2 ? '#CD7F32' : 'rgba(0,0,0,0.7)',
                    color: idx < 3 ? '#000' : 'white',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 700
                  }}>{idx + 1}</div>
                </div>
                <div style={{ padding: '12px' }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: 'white', marginBottom: '2px' }}>{player.name.split(' ').pop()}</p>
                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>{player.position}</p>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#10b981', marginTop: '8px' }}>{player.goals} goals</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section style={{ padding: '0 20px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Quick Links</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Link href="/teams" style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '20px',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            <span style={{ fontSize: '24px' }}>⚽</span>
            <span style={{ color: 'white', fontWeight: 600, fontSize: '14px' }}>Teams</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>View all teams</span>
          </Link>
          <Link href="/schedule" style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '20px',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            <span style={{ fontSize: '24px' }}>📅</span>
            <span style={{ color: 'white', fontWeight: 600, fontSize: '14px' }}>Schedule</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Upcoming matches</span>
          </Link>
        </div>
      </section>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
