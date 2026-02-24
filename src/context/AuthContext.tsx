import { createContext, useContext, useState, ReactNode } from 'react';
import { AuthUser, Role } from '../types';

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string, role: Role) => boolean;
  register: (name: string, email: string, password: string, role: Role) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Simulated user store
const MOCK_USERS: AuthUser[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    role: 'author',
    avatar:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: '2',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
    avatar:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: '3',
    name: 'Emma Wilson',
    email: 'emma@example.com',
    role: 'reader',
    avatar:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = (email: string, _password: string, role: Role): boolean => {
    // Simulate JWT login — match by email or use demo
    const found = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    );
    if (found) {
      setUser(found);
      // Simulate storing a fake JWT token
      localStorage.setItem('token', `fake-jwt-${found.id}-${found.role}`);
      return true;
    }
    // Allow demo login with any credentials matching the role
    const demoUser: AuthUser = {
      id: 'demo',
      name: email.split('@')[0] || 'User',
      email,
      role,
      avatar:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    };
    setUser(demoUser);
    localStorage.setItem('token', `fake-jwt-demo-${role}`);
    return true;
  };

  const register = (name: string, email: string, _password: string, role: Role): boolean => {
    const newUser: AuthUser = {
      id: String(Date.now()),
      name,
      email,
      role,
      avatar:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    };
    setUser(newUser);
    localStorage.setItem('token', `fake-jwt-${newUser.id}-${role}`);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
