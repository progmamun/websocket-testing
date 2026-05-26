import express, { Request, Response } from 'express';
import { createServer } from 'node:http';
import { Server, Socket } from 'socket.io';
import path from 'path';

const app = express();
const server = createServer(app);
const io = new Server(server);

// Serve static files from public directory
app.use(express.static(path.join(process.cwd(), 'public')));

app.get('/', (_req: Request, res: Response) => {
  res.sendFile(path.join(process.cwd(), 'public', 'index.html'));
});

io.on('connection', (socket: Socket) => {
  console.log(`A User Connected: ${socket.id}`);

  socket.on('message', (msg: string) => {
    console.log(msg);

    // Broadcast message to all connected clients
    io.emit('message', msg);
  });

  socket.on('disconnect', () => {
    console.log('User Disconnected');
  });
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
