'use client';

import { Player } from '@/types';
import Link from 'next/link';
import { User } from 'lucide-react';

interface PlayerCardProps {
    player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
    return (
        <Link href={`/players/${player.id}`} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem' }}>
            <div style={{
                width: '3rem',
                height: '3rem',
                borderRadius: '50%',
                background: 'var(--surface-hover)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)'
            }}>
                {player.photoUrl ? (
                    <img src={player.photoUrl} alt={player.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                ) : (
                    <User size={24} />
                )}
            </div>

            <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>{player.name}</h4>
                <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span>#{player.number}</span>
                    <span>•</span>
                    <span>{player.position}</span>
                </div>
            </div>

            <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{player.stats.goals}G</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{player.stats.assists}A</div>
            </div>
        </Link>
    );
}
