import { User } from '../types';

export const users: Record<string, User> = {};

export const addUser = (user: User): void => {
  users[user.username] = user;
};

export const findUserByUsername = (username: string): User | undefined => {
  return users[username];
};

export const getAllUsers = (): User[] => {
  return Object.values(users);
};



