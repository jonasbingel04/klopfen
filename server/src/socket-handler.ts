import { Server, Socket } from "socket.io";
import { activeGames, GameRoom, Player} from "./game-state";

export const setupSocketHandlers = (io: Server) => {
    io.on('connection', (socket: Socket) => {
        console.log("New player connected:", socket.id);

        socket.on('join_room', ({roomId, playerName}) => {
            socket.join(roomId);

            //erstellt raum, falls ID nicht exisitiert
            if (!activeGames.has(roomId)) {
                activeGames.set(roomId, {
                    roomId,
                    players: [],
                    status: "LOBBY",
                    turnIndex: 0

                });
            }
            const room = activeGames.get(roomId)!;

            //add Spieler zu State
            const newPlayer: Player = {
                id: socket.id,
                name: playerName,
                cards: [],
                knocksLeft: 3,
                isReady: false
            };

            room.players.push(newPlayer);

            //neuen State an alle im Raum schicken
            io.to(roomId).emit('game_state_update', room);

            console.log(`Player ${playerName} joined room ${roomId}`);
        });

        socket.on('player_ready', ({roomId}) => {
            const room = activeGames.get(roomId);
            if (!room) return;

            const player = room.players.find(p => p.id === socket.id);
            if (player) {
                player.isReady = true;
                console.log(`Player ${player.name} in room ${roomId} is ready.`)
            }

            const allReady = room.players.length >= 2 && room.players.every(p => p.isReady);

            if (allReady) {
                startGame(roomId, io);
            } else {
                io.to(roomId).emit('game_state_update', room);
            }
        })

        socket.on('disconnect', () => {
            console.log("Player has disconnected:", socket.id)
            for ( const roomId of socket.rooms) {
                if (activeGames.has(roomId)) {
                    const room = activeGames.get(roomId)!;

                    //Spieler entfernen
                    room.players = room.players.filter(p => p.id !== socket.id);
                    console.log(`Player ${socket.id} removed from room ${roomId}`);

                    if (room.players.length === 0) {
                        activeGames.delete(roomId);
                        console.log(`Room ${roomId} deleted (empty).`);
                    } else {
                        io.to(roomId).emit('game_state_update', room);
                    }
                }
            }
        });
    });
};

function startGame(roomId: string, io: Server) {
    const room = activeGames.get(roomId);
    if (!room) return;

    room.status = "PLAYING";
    room.turnIndex = 0;

    //TODO: Shuffel, austeilen

    io.to(roomId).emit('game_started', room);
    console.log(`Game in room ${roomId} started.`);
}