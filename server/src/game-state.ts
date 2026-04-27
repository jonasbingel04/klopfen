export interface Player {
    id: string;
    name: string;
    cards: number[];
    knocksLeft: number;
    isReady: boolean;
}

export interface GameRoom {
    roomId: string;
    players: Player[];
    status: "LOBBY" | "PLAYING";
    turnIndex: number;
}

export const activeGames = new Map<string, GameRoom>();