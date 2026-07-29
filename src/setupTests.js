import '@testing-library/jest-dom';

console.log('setupTests.js is running');
window.fetchAPI = jest.fn(() => ['17:00', '18:00', '19:00']);
window.submitAPI = jest.fn(() => true);
console.log('window.fetchAPI is now:', typeof window.fetchAPI);