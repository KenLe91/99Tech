/**
 * Test data management for Login and Cart features
 * Centralized test data for different test scenarios
 */

export interface TestUser {
  username: string;
  password: string;
  email?: string;
}

export interface ProductData {
  name: string;
  price: number;
  category: string;
}

// Valid test users
export const validUsers: TestUser[] = [
  {
    username: 'abczxc',
    password: 'abczxc123'
  },
  {
    username: 'demo_abczxc',
    password: 'abczxc123'
  },
];

// Invalid test users
export const invalidUsers: TestUser[] = [
  {
    username: 'invaliduser',
    password: 'wrongpass',
  },
  {
    username: 'testuser',
    password: 'wrongpassword',
  },
  {
    username: 'nonexistent',
    password: 'anypass',
  },
];

// Edge case test data
export const edgeCaseUsers: TestUser[] = [
  {
    username: '',
    password: 'testpass',
  },
  {
    username: 'testuser',
    password: '',
  },
  {
    username: '',
    password: '',
  },
  {
    username: 'a'.repeat(100), // Very long username
    password: 'testpass',
  },
  {
    username: 'testuser',
    password: 'a'.repeat(100), // Very long password
  },
  {
    username: 'test@user#123',
    password: 'testpass',
  },
  {
    username: 'testuser',
    password: 'test@pass#123',
  },
];

// Product test data
export const products: ProductData[] = [
  {
    name: 'Samsung galaxy s6',
    price: 360,
    category: 'Phones',
  },
  {
    name: 'Nokia lumia 1520',
    price: 820,
    category: 'Phones',
  },
  {
    name: 'Nexus 6',
    price: 650,
    category: 'Phones',
  },
  {
    name: 'Sony xperia z5',
    price: 320,
    category: 'Phones',
  },
];

// API endpoints
export const apiEndpoints = {
  login: '/login',
  signup: '/signup',
  addToCart: '/addtocart',
  viewCart: '/viewcart',
  deleteCart: '/deletecart',
  placeOrder: '/orders',
};

// Test data exports
export const testData = {
  validUsers,
  invalidUsers,
  edgeCaseUsers,
  products,
  endpoints: apiEndpoints,
};



