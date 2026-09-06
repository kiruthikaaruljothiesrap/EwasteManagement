"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = exports.verifyAuth = void 0;
const firebase_1 = require("../config/firebase");
const User_1 = require("../models/User");
const verifyAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Missing token' });
        }
        const token = authHeader.split('Bearer ')[1];
        let firebaseUid = null;
        let email = null;
        const auth = (0, firebase_1.adminAuth)();
        if (auth) {
            try {
                const decodedToken = await auth.verifyIdToken(token);
                firebaseUid = decodedToken.uid;
                email = decodedToken.email || null;
            }
            catch (err) {
                // Fallback for development/demo tokens if admin verification fails
                if (process.env.NODE_ENV !== 'production' && token.startsWith('demo-token-')) {
                    firebaseUid = token.replace('demo-token-', '');
                }
                else {
                    return res.status(401).json({ success: false, message: 'Invalid token' });
                }
            }
        }
        else {
            // In dev fallback mode when Firebase Admin config is absent
            if (token.startsWith('demo-token-')) {
                firebaseUid = token.replace('demo-token-', '');
            }
            else {
                // Simple base64 or fallback decode
                firebaseUid = token;
            }
        }
        if (!firebaseUid) {
            return res.status(401).json({ success: false, message: 'Invalid authentication credentials' });
        }
        // Find MongoDB User
        let mongoUser = await User_1.User.findOne({ firebaseUid });
        if (!mongoUser) {
            // Auto register default profile if not exists
            mongoUser = await User_1.User.create({
                firebaseUid,
                name: email ? email.split('@')[0] : 'Eco User',
                email: email || `${firebaseUid}@ecoloop.org`,
                role: 'USER',
            });
        }
        req.user = mongoUser;
        req.firebaseUid = firebaseUid;
        next();
    }
    catch (error) {
        console.error('Auth Middleware Error:', error);
        res.status(401).json({ success: false, message: 'Authentication failed', error: error.message });
    }
};
exports.verifyAuth = verifyAuth;
const requireRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Forbidden: Access restricted to ${allowedRoles.join(' or ')} role`,
            });
        }
        next();
    };
};
exports.requireRole = requireRole;
