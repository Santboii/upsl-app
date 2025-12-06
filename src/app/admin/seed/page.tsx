'use client';

import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, doc, setDoc, writeBatch } from 'firebase/firestore';
import { MOCK_TEAMS, MOCK_PLAYERS } from '@/lib/mockData';

export default function SeedPage() {
    const [status, setStatus] = useState('Idle');
    const [loading, setLoading] = useState(false);

    const handleSeed = async () => {
        setLoading(true);
        setStatus('Seeding started...');

        try {
            const batch = writeBatch(db);

            // Seed Teams
            MOCK_TEAMS.forEach((team) => {
                const teamRef = doc(collection(db, 'teams'), team.id);
                batch.set(teamRef, team);
            });

            // Seed Players
            MOCK_PLAYERS.forEach((player) => {
                const playerRef = doc(collection(db, 'players'), player.id);
                batch.set(playerRef, player);
            });

            await batch.commit();
            setStatus('Seeding complete! Added teams and players.');
        } catch (error) {
            console.error('Error seeding database:', error);
            setStatus(`Error: ${(error as Error).message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <h1 className="heading-lg">Database Seeding</h1>
            <p style={{ marginBottom: '1rem' }}>
                Click the button below to populate the Firestore database with sample data (3 Teams, ~50 Players).
            </p>

            <button
                className="btn btn-primary"
                onClick={handleSeed}
                disabled={loading}
            >
                {loading ? 'Seeding...' : 'Seed Database'}
            </button>

            {status && (
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
                    <strong>Status:</strong> {status}
                </div>
            )}
        </div>
    );
}
