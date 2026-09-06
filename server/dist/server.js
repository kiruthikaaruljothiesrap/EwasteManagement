"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const mongodb_1 = require("./config/mongodb");
require("./config/firebase"); // Init firebase admin
// Import Routes
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const ewaste_routes_1 = __importDefault(require("./routes/ewaste.routes"));
const vendor_routes_1 = __importDefault(require("./routes/vendor.routes"));
const pickup_routes_1 = __importDefault(require("./routes/pickup.routes"));
const offer_routes_1 = __importDefault(require("./routes/offer.routes"));
const transaction_routes_1 = __importDefault(require("./routes/transaction.routes"));
const course_routes_1 = __importDefault(require("./routes/course.routes"));
const community_routes_1 = __importDefault(require("./routes/community.routes"));
const leaderboard_routes_1 = __importDefault(require("./routes/leaderboard.routes"));
const analytics_routes_1 = __importDefault(require("./routes/analytics.routes"));
const message_routes_1 = __importDefault(require("./routes/message.routes"));
const notification_routes_1 = __importDefault(require("./routes/notification.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const io = new socket_io_1.Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    },
});
// Middleware
app.use((0, helmet_1.default)({ contentSecurityPolicy: false }));
app.use((0, cors_1.default)({ origin: '*' }));
app.use(express_1.default.json({ limit: '25mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '25mb' }));
// Connect Database
(0, mongodb_1.connectDB)();
// API Router
const apiRouter = express_1.default.Router();
apiRouter.use('/auth', auth_routes_1.default);
apiRouter.use('/ewaste', ewaste_routes_1.default);
apiRouter.use('/vendors', vendor_routes_1.default);
apiRouter.use('/pickups', pickup_routes_1.default);
apiRouter.use('/offers', offer_routes_1.default);
apiRouter.use('/transactions', transaction_routes_1.default);
apiRouter.use('/courses', course_routes_1.default);
apiRouter.use('/community', community_routes_1.default);
apiRouter.use('/leaderboard', leaderboard_routes_1.default);
apiRouter.use('/analytics', analytics_routes_1.default);
apiRouter.use('/messages', message_routes_1.default);
apiRouter.use('/notifications', notification_routes_1.default);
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
    socket.on('join:room', (roomId) => {
        socket.join(roomId);
        console.log(`📌 Socket ${socket.id} joined room: ${roomId}`);
    });
    socket.on('send:message', (data) => {
        if (data.conversationId) {
            io.to(data.conversationId).emit('new:message', data);
        }
    });
    socket.on('update:pickup', (data) => {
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
