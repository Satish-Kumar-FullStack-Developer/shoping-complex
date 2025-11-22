import bcrypt from 'bcryptjs';

interface User {
  id: string;
  name: string;
  email: string;
  hashedPassword: string;
  role: 'user' | 'admin';
  createdAt: string;
}

// Mock users for development/demo purposes
// In production, these should be stored in a database
// Note: Passwords are demo passwords and should never be used in production
const generateHashedPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// Pre-generated hashed passwords for demo accounts
// Password: demo123 -> hashed
const demoUserPassword = '$2a$10$YIvxHPYOdKg7uWPCgxDd0Oxo1S5xJM0xJ5HzJ6XvxI9cJ9P8nGLIq';
// Password: admin123 -> hashed
const adminPassword = '$2a$10$ZcDRvAeN7L6nJ6KM9K7F2ejYQvXqYQ7wZ8yP2QjPmL5zM9X8yQ3bG';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Demo User',
    email: 'user@example.com',
    hashedPassword: demoUserPassword,
    role: 'user',
    createdAt: '2023-01-01'
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@example.com',
    hashedPassword: adminPassword,
    role: 'admin',
    createdAt: '2023-01-01'
  },
  {
    id: 'user-2',
    name: 'John Doe',
    email: 'john@example.com',
    hashedPassword: demoUserPassword,
    role: 'user',
    createdAt: '2023-02-15'
  },
  {
    id: 'user-3',
    name: 'Jane Smith',
    email: 'jane@example.com',
    hashedPassword: demoUserPassword,
    role: 'user',
    createdAt: '2023-03-20'
  }
];

/**
 * Demo Credentials:
 * 
 * Regular User:
 * Email: user@example.com
 * Password: demo123
 * 
 * Admin User:
 * Email: admin@example.com
 * Password: admin123
 * 
 * Other Users:
 * Email: john@example.com or jane@example.com
 * Password: demo123
 * 
 * Note: These are demo accounts for development only.
 * In production, use proper user authentication with a database.
 */
