
import * as jose from 'jose';
import { User, UserRole } from '../types';
import { db, StoredUser } from './dbService';

const SECRET = new TextEncoder().encode('neurofleetx-ultra-secure-key-2025');
const TOKEN_KEY = 'nf_auth_token';

export const createToken = async (user: User): Promise<string> => {
  return await new jose.SignJWT({ ...user })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(SECRET);
};

export const verifyToken = async (token: string): Promise<User | null> => {
  try {
    const { payload } = await jose.jwtVerify(token, SECRET);
    return payload as unknown as User;
  } catch (error) {
    return null;
  }
};

export const login = async (email: string, password?: string): Promise<{ user: User; token: string }> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const users = db.getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid credentials. User not found.');
  }

  const { password: _, ...userWithoutPassword } = user;
  const token = await createToken(userWithoutPassword as User);
  localStorage.setItem(TOKEN_KEY, token);
  return { user: userWithoutPassword as User, token };
};

export const register = async (email: string, role: UserRole, password?: string, name?: string): Promise<{ user: User; token: string }> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const users = db.getUsers();
  if (users.find(u => u.email === email)) {
    throw new Error('User already exists.');
  }

  const newUser: StoredUser = {
    id: `U-${Math.floor(Math.random() * 9000) + 1000}`,
    name: name || email.split('@')[0],
    email,
    role,
    password,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
  };

  db.saveUser(newUser);
  
  const { password: _, ...userWithoutPassword } = newUser;
  const token = await createToken(userWithoutPassword as User);
  localStorage.setItem(TOKEN_KEY, token);
  return { user: userWithoutPassword as User, token };
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const getStoredSession = async (): Promise<User | null> => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  return await verifyToken(token);
};
