
// In a real-world application, this data must come from a secure backend service.
// Storing credentials directly in the client-side code is NOT secure and is done
// here for demonstration purposes only, as per the user's request structure.

export interface User {
  email: string;
  password: string;
}

// NOTE: This is placeholder data. Replace with your actual user credentials.
export const authorizedUsers: User[] = [
  {
    email: 'jeeva.v@care.ac.in',
    password: 'jeeva@10'
  },
  {
    email: 'balasubramanian.r@care.ac.in',
    password: 'bala@2005'
  },
  {
    email: 'gayathri.n@care.ac.in',
    password: 'gayu@05'
  },
  {
    email: 'abdullah.a@care.ac.in',
    password: 'abdul@2005'
  },
  {
    email: 'gowtham.k@care.ac.in',
    password: 'gowt@2005'
  },
  {
    email: 'abinesh.a@care.ac.in',
    password: 'abi@2006'
  }
];

// NOTE: This is a placeholder whitelist for Google accounts.
// Add the email addresses of Google users who should have access.
export const authorizedGoogleUsers: string[] = [
    'authorized.google.user@gmail.com',
    'another.user@google.com'
];