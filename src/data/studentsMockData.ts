import type { Student } from '../types';

// Sample data arrays for generating realistic student information
const firstNames = [
  'Eleanor', 'Jessia', 'Jenny', 'Guy', 'Jacob', 'Jane', 'Floyd', 'Emma',
  'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason', 'Isabella',
  'William', 'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas',
  'Harper', 'Henry', 'Evelyn', 'Alexander', 'Abigail', 'Michael', 'Emily'
];

const lastNames = [
  'Pena', 'Rose', 'Wilson', 'Hawkins', 'Jones', 'Cooper', 'Miles', 'Smith',
  'Johnson', 'Williams', 'Brown', 'Garcia', 'Miller', 'Davis', 'Rodriguez',
  'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Anderson', 'Thomas', 'Taylor'
];

const addresses = [
  'TA-107 Newyork',
  'Australia, Sydney',
  'UK, London',
  'Canada, Toronto',
  'Germany, Berlin',
  'France, Paris',
  'Spain, Madrid',
  'Italy, Rome',
  'Japan, Tokyo',
  'China, Beijing',
  'India, Mumbai',
  'Brazil, Rio',
  'Mexico City',
  'Russia, Moscow',
  'South Korea, Seoul'
];

const classes = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];

/**
 * Generate a random date of birth for students aged 15-22
 * Returns format: DD/MM/YYYY
 */
const generateDOB = (): string => {
  const year = 2001 + Math.floor(Math.random() * 8); // 2001-2008
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  return `${day}/${month}/${year}`;
};

/**
 * Generate a random phone number with country code
 * Returns format: +XXX XXXXXXXX
 */
const generatePhone = (): string => {
  const countryCodes = ['+1', '+44', '+61', '+91', '+81', '+123'];
  const randomCode = countryCodes[Math.floor(Math.random() * countryCodes.length)];
  const number = Math.floor(Math.random() * 90000000) + 10000000; // 8-digit number
  return `${randomCode} ${number}`;
};

/**
 * Generate an array of mock student data
 * @param count - Number of students to generate (default: 30)
 * @returns Array of Student objects
 */
export const generateMockStudents = (count: number = 30): Student[] => {
  return Array.from({ length: count }, (_, index) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

    return {
      id: `student-${index + 1}`,
      name: `${firstName} ${lastName}`,
      roll: `#${String(index + 1).padStart(2, '0')}`,
      avatar: `https://i.pravatar.cc/150?img=${(index % 70) + 1}`, // Pravatar has 70 images
      address: addresses[Math.floor(Math.random() * addresses.length)],
      class: classes[Math.floor(Math.random() * classes.length)],
      dateOfBirth: generateDOB(),
      phone: generatePhone(),
    };
  });
};

/**
 * Pre-generated array of 30 mock students
 * Use this for consistent demo data
 */
export const mockStudents: Student[] = generateMockStudents(30);
