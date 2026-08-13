import { Request, Response, NextFunction } from 'express';
import { adminAuth } from '../config/firebase';
import { User } from '../models/User';

export interface AuthenticatedRequest extends Request {
  user?: any;
  firebaseUid?: string;
}

export const verifyAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Unauthorized: Missing token' });
    }

    const token = authHeader.split('Bearer ')[1];
    let firebaseUid: string | null = null;
    let email: string | null = null;

    const auth = adminAuth();
    if (auth) {
      try {
        const decodedToken = await auth.verifyIdToken(token);
        firebaseUid = decodedToken.uid;
        email = decodedToken.email || null;
      } catch (err) {
        // Fallback for development/demo tokens if admin verification fails
        if (process.env.NODE_ENV !== 'production' && token.startsWith('demo-token-')) {
          firebaseUid = token.replace('demo-token-', '');
        } else {
          return res.status(401).json({ success: false, message: 'Invalid token' });
        }
      }
    } else {
      // In dev fallback mode when Firebase Admin config is absent
      if (token.startsWith('demo-token-')) {
        firebaseUid = token.replace('demo-token-', '');
      } else {
        // Simple base64 or fallback decode
        firebaseUid = token;
      }
    }

    if (!firebaseUid) {
      return res.status(401).json({ success: false, message: 'Invalid authentication credentials' });
    }

    // Find MongoDB User
    let mongoUser = await User.findOne({ firebaseUid });

    if (!mongoUser) {
      // Auto register default profile if not exists
      mongoUser = await User.create({
        firebaseUid,
        name: email ? email.split('@')[0] : 'Eco User',
        email: email || `${firebaseUid}@ecoloop.org`,
        role: 'USER',
      });
    }

    req.user = mongoUser;
    req.firebaseUid = firebaseUid;
    next();
  } catch (error: any) {
    console.error('Auth Middleware Error:', error);
    res.status(401).json({ success: false, message: 'Authentication failed', error: error.message });
  }
};

export const requireRole = (allowedRoles: ('USER' | 'VENDOR' | 'ADMIN')[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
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
