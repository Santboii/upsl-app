export type Role = 'admin' | 'coach' | 'scout' | 'player';

export interface User {
    uid: string;
    email: string;
    role: Role;
    displayName?: string;
    photoURL?: string;
    playerProfileId?: string; // If the user is a player
    teamId?: string; // If the user is a coach
    createdAt: number;
}

export interface Team {
    id: string;
    name: string;
    logoUrl?: string;
    ageGroup: string; // e.g., "U14", "U16"
    coachId?: string;
    stats: {
        played: number;
        won: number;
        drawn: number;
        lost: number;
        goalsFor: number;
        goalsAgainst: number;
        points: number;
    };
}

export interface Player {
    id: string;
    teamId: string;
    name: string;
    number: number;
    position: string; // e.g., "Forward", "Midfielder"
    ageGroup: string;
    photoUrl?: string;
    bio?: string;
    videoLinks?: string[]; // URLs to YouTube/Vimeo
    stats: {
        appearances: number;
        goals: number;
        assists: number;
        yellowCards: number;
        redCards: number;
        minutesPlayed: number;
    };
    tags?: string[]; // e.g., "Captain", "Pacey"
}

export interface Match {
    id: string;
    homeTeamId: string;
    awayTeamId: string;
    homeTeamName: string; // Denormalized for easier display
    awayTeamName: string; // Denormalized for easier display
    date: number; // Timestamp
    location: string;
    status: 'scheduled' | 'live' | 'completed' | 'cancelled';
    score?: {
        home: number;
        away: number;
    };
}

export interface Announcement {
    id: string;
    title: string;
    content: string;
    date: number;
    authorId: string;
}
