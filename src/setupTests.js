import '@testing-library/jest-dom';

window.fetchAPI = jest.fn(() => ['17:00', '18:00', '19:00']);
window.submitAPI = jest.fn(() => true);