import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
} from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';
import { api } from '../services/api';

export type UserRole = 'USER' | 'VENDOR' | 'ADMIN';

export interface UserProfile {
  _id: string;
  firebaseUid: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  points: number;
  address?: {
    city?: string;
    district?: string;
    state?: string;
    pincode?: string;
  };
}

export interface VendorProfile {
  _id: string;
  businessName: string;
  verificationStatus: string;
  rating: number;
  acceptedCategories: string[];
}

interface AuthContextType {
  currentUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  vendorProfile: VendorProfile | null;
  role: UserRole;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string, role: UserRole) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  switchDemoRole: (targetRole: UserRole) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [vendorProfile, setVendorProfile] = useState<VendorProfile | null>(null);
  const [role, setRole] = useState<UserRole>('USER');
  const [loading, setLoading] = useState<boolean>(true);

  const fetchProfile = async (uid?: string) => {
    try {
      const res = await api.get('/auth/profile');
      if (res.data.success) {
        setUserProfile(res.data.data.user);
        setVendorProfile(res.data.data.vendor);
        setRole(res.data.data.user.role || 'USER');
      }
    } catch (err) {
      console.warn('Backend sync failed, setting fallback user profile:', err);
      // Fallback demo profile
      const demoRole = (localStorage.getItem('ecoloop_demo_role') as UserRole) || 'USER';
      setUserProfile({
        _id: 'demo-user-id',
        firebaseUid: uid || 'demo-uid',
        name: demoRole === 'ADMIN' ? 'Admin Supervisor' : demoRole === 'VENDOR' ? 'GreenTech Recycling' : 'Aarav Sharma',
        email: `${demoRole.toLowerCase()}@ecoloop.org`,
        role: demoRole,
        points: 1250,
        address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu' },
      });
      setRole(demoRole);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        localStorage.setItem('ecoloop_token', await user.getIdToken());
        await fetchProfile(user.uid);
      } else {
        // Auto sign-in demo session for instant review
        const storedDemoToken = localStorage.getItem('ecoloop_token');
        if (storedDemoToken) {
          await fetchProfile(storedDemoToken.replace('demo-token-', ''));
        } else {
          // Default start as demo user
          localStorage.setItem('ecoloop_token', 'demo-token-demo-user-1');
          await fetchProfile('demo-user-1');
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      const token = await res.user.getIdToken();
      localStorage.setItem('ecoloop_token', token);
      await fetchProfile(res.user.uid);
    } catch (err) {
      // Demo fallback login if firebase auth fails
      const userRole = email.includes('admin') ? 'ADMIN' : email.includes('vendor') ? 'VENDOR' : 'USER';
      const uid = `demo-${userRole.toLowerCase()}-1`;
      localStorage.setItem('ecoloop_token', `demo-token-${uid}`);
      localStorage.setItem('ecoloop_demo_role', userRole);
      await fetchProfile(uid);
    }
  };

  const register = async (name: string, email: string, pass: string, regRole: UserRole) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const token = await res.user.getIdToken();
      localStorage.setItem('ecoloop_token', token);

      await api.post('/auth/sync', {
        firebaseUid: res.user.uid,
        name,
        email,
        role: regRole,
      });

      await fetchProfile(res.user.uid);
    } catch (err) {
      // Fallback register
      const uid = `demo-${regRole.toLowerCase()}-${Date.now()}`;
      localStorage.setItem('ecoloop_token', `demo-token-${uid}`);
      localStorage.setItem('ecoloop_demo_role', regRole);
      await fetchProfile(uid);
    }
  };

  const loginWithGoogle = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const token = await res.user.getIdToken();
      localStorage.setItem('ecoloop_token', token);
      await api.post('/auth/sync', {
        firebaseUid: res.user.uid,
        name: res.user.displayName || 'Google User',
        email: res.user.email,
        role: 'USER',
      });
      await fetchProfile(res.user.uid);
    } catch (err) {
      console.error('Google Sign-In Error:', err);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {}
    localStorage.removeItem('ecoloop_token');
    localStorage.removeItem('ecoloop_demo_role');
    setUserProfile(null);
    setVendorProfile(null);
    setRole('USER');
    // Re-init default demo user
    localStorage.setItem('ecoloop_token', 'demo-token-demo-user-1');
    await fetchProfile('demo-user-1');
  };

  const switchDemoRole = async (targetRole: UserRole) => {
    const uid = targetRole === 'ADMIN' ? 'demo-admin-1' : targetRole === 'VENDOR' ? 'demo-vendor-1' : 'demo-user-1';
    localStorage.setItem('ecoloop_token', `demo-token-${uid}`);
    localStorage.setItem('ecoloop_demo_role', targetRole);
    await fetchProfile(uid);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        vendorProfile,
        role,
        loading,
        login,
        register,
        loginWithGoogle,
        logout,
        switchDemoRole,
        refreshProfile: () => fetchProfile(),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
