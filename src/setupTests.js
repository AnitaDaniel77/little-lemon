import '@testing-library/jest-dom';

// fetchAPI normally comes from the script tag in public/index.html,
// which Jest never loads - so it needs a fake version here just for tests
global.fetchAPI = jest.fn(() => ['17:00', '18:00', '19:00']);
global.submitAPI = jest.fn(() => true);