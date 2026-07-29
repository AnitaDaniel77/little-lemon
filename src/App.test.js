import { updateTimes, initializeTimes } from './App';

beforeEach(() => {
  // re-create the mock immediately before every test, so nothing
  // in between can reset or wipe its behavior first
  window.fetchAPI = jest.fn(() => ['17:00', '18:00', '19:00']);
});

test('initializeTimes returns the mocked fetchAPI times', () => {
  const result = initializeTimes();
  expect(result).toEqual(['17:00', '18:00', '19:00']);
});

test('updateTimes returns the mocked fetchAPI times on date_change', () => {
  const currentState = ['old', 'values'];
  const action = { type: 'date_change', date: '2026-08-01' };

  const result = updateTimes(currentState, action);
  expect(result).toEqual(['17:00', '18:00', '19:00']);
});