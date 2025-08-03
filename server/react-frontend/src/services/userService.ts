import { api } from './api';

// User type definition
export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

// User service
export const userService = {
  // Get all users
  async getUsers(): Promise<User[]> {
    return api.get<User[]>('/users');
  },

  // Get user by ID
  async getUserById(id: number): Promise<User> {
    return api.get<User>(`/users/${id}`);
  },

  // Create new user
  async createUser(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    return api.post<User>('/users', userData);
  },

  // Update user
  async updateUser(id: number, userData: Partial<User>): Promise<User> {
    return api.put<User>(`/users/${id}`, userData);
  },

  // Delete user
  async deleteUser(id: number): Promise<void> {
    return api.delete<void>(`/users/${id}`);
  },
};
