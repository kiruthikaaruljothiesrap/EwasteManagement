import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDB } from './config/mongodb';
import './config/firebase'; // Init firebase admin

// Import Routes
import authRoutes from './routes/auth.routes';
import ewasteRoutes from './routes/ewaste.routes';
import vendorRoutes from './routes/vendor.routes';
import pickupRoutes from './routes/pickup.routes';
import offerRoutes from './routes/offer.routes';
import transactionRoutes from './routes/transaction.routes';
import courseRoutes from './routes/course.routes';
import communityRoutes from './routes/community.routes';
import leaderboardRoutes from './routes/leaderboard.routes';
import analyticsRoutes from './routes/analytics.routes';
import messageRoutes from './routes/message.routes';
import notificationRoutes from './routes/notification.routes';

dotenv.config();

const app = express();
const server = http.createServer(app);

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  },
});

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Connect Database
connectDB();

// API Router
const apiRouter = express.Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/ewaste', ewasteRoutes);
apiRouter.use('/vendors', vendorRoutes);
apiRouter.use('/pickups', pickupRoutes);
apiRouter.use('/offers', offerRoutes);
apiRouter.use('/transactions', transactionRoutes);
apiRouter.use('/courses', courseRoutes);
apiRouter.use('/community', communityRoutes);
apiRouter.use('/leaderboard', leaderboardRoutes);
apiRouter.use('/analytics', analyticsRoutes);
apiRouter.use('/messages', messageRoutes);
apiRouter.use('/notifications', notificationRoutes);

apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    service: 'EcoLoop E-Waste Circular Economy Platform API',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', apiRouter);

// Socket.IO Real-Time Connection
io.on('connection', (socket) => {
  console.log(`⚡ Socket connected: ${socket.id}`);

  socket.on('join:room', (roomId: string) => {
    socket.join(roomId);
    console.log(`📌 Socket ${socket.id} joined room: ${roomId}`);
  });

  socket.on('send:message', (data: any) => {
    if (data.conversationId) {
      io.to(data.conversationId).emit('new:message', data);
    }
  });

  socket.on('update:pickup', (data: any) => {
    io.emit('pickup:status_changed', data);
  });

  socket.on('disconnect', () => {
    console.log(`🔌 Socket disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 EcoLoop Server running on port ${PORT}`);
  console.log(`🌐 API Endpoint: http://localhost:${PORT}/api`);
});
