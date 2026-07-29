import { updateTimes, initializeTimes } from './App'; // testing the reducer functions directly

test('initializeTimes returns the correct starting times', () => {
  const result = initializeTimes();
  expect(result).toEqual(['17:00', '18:00', '19:00', '20:00', '21:00']);
});

test('updateTimes returns the same state for now (placeholder behavior)', () => {
  const currentState = ['17:00', '18:00'];
  const action = { type: 'date_change', date: '2026-08-01' };

  const result = updateTimes(currentState, action);
  expect(result).toEqual(currentState); // confirms current placeholder logic
});