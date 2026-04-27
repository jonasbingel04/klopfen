import express from 'express'
import { createServer } from "http";
import { Server } from "socket.io";
import { setupSocketHandlers } from './src/socket-handler';

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

setupSocketHandlers(io);

const PORT = 3001;
httpServer.listen(PORT, () => {
    console.log(`Multiplayer server runs. Port: ${PORT}`);
});