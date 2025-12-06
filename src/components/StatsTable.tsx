'use client';

import { Team } from '@/types';

interface StatsTableProps {
    teams: Team[];
}

export default function StatsTable({ teams }: StatsTableProps) {
    // Sort teams by points (desc), then goal difference (desc)
    const sortedTeams = [...teams].sort((a, b) => {
        if (b.stats.points !== a.stats.points) {
            return b.stats.points - a.stats.points;
        }
        const gdA = a.stats.goalsFor - a.stats.goalsAgainst;
        const gdB = b.stats.goalsFor - b.stats.goalsAgainst;
        return gdB - gdA;
    });

    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Pos</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Team</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>P</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>W</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>D</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>L</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>GF</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>GA</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>GD</th>
                        <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Pts</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedTeams.map((team, index) => {
                        const gd = team.stats.goalsFor - team.stats.goalsAgainst;
                        return (
                            <tr key={team.id} style={{ borderBottom: '1px solid var(--surface-hover)' }}>
                                <td style={{ padding: '1rem' }}>{index + 1}</td>
                                <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--primary-light)' }}>{team.name}</td>
                                <td style={{ padding: '1rem' }}>{team.stats.played}</td>
                                <td style={{ padding: '1rem' }}>{team.stats.won}</td>
                                <td style={{ padding: '1rem' }}>{team.stats.drawn}</td>
                                <td style={{ padding: '1rem' }}>{team.stats.lost}</td>
                                <td style={{ padding: '1rem' }}>{team.stats.goalsFor}</td>
                                <td style={{ padding: '1rem' }}>{team.stats.goalsAgainst}</td>
                                <td style={{ padding: '1rem' }}>{gd > 0 ? `+${gd}` : gd}</td>
                                <td style={{ padding: '1rem', fontWeight: 700 }}>{team.stats.points}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
