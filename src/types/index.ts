export type Role = 'author' | 'admin';

export interface Book {
  id: string;
  title: string;
  description: string;
  cover: string;
  author: string;
  category: string;
  tags: string[];
  status: 'approved' | 'pending' | 'rejected';
  downloads: number;
  readers: number;
  uploadedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'author' | 'reader';
  avatar: string;
  status: 'active' | 'suspended';
  joinedAt: string;
  booksRead?: number;
}

export interface Activity {
  id: string;
  type: 'upload' | 'download' | 'approval' | 'rejection';
  message: string;
  timestamp: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}
