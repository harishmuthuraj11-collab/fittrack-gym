import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEmail,
  isValidMobile,
  validateBookingForm,
  validateContactForm,
  validateStaffAuthInput,
} from './validation';
import { filterClassSessions, groupSessionsByDay } from './schedule';
import { SAMPLE_CLASS_SCHEDULE } from '../data/fittrackData';

test('email and mobile validation enforces accurate formats', () => {
  assert.equal(isValidEmail('member@example.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);

  assert.equal(isValidMobile('+91 98765 43210'), true);
  assert.equal(isValidMobile('9876543210'), true);
  assert.equal(isValidMobile('12345'), false);
  assert.equal(isValidMobile('abc9876543210'), false);
});

test('validateBookingForm catches missing required fields and accepts valid trial payloads', () => {
  const emptyErrors = validateBookingForm({
    fullName: '',
    email: 'bad',
    mobile: '123',
    preferredLocation: '',
    interestedProgram: '',
    preferredDate: '',
    preferredTime: '',
    bookingType: 'Free 7-Day Trial',
    message: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.mobile);
  assert.ok(emptyErrors.preferredLocation);
  assert.ok(emptyErrors.interestedProgram);
  assert.ok(emptyErrors.preferredDate);
  assert.ok(emptyErrors.preferredTime);

  const validErrors = validateBookingForm({
    fullName: 'Ananya Sundaram',
    email: 'ananya@example.com',
    mobile: '+91 98765 43210',
    preferredLocation: 'FitTrack Peelamedu (Flagship Studio)',
    interestedProgram: 'Strength Training',
    preferredDate: '2026-12-10',
    preferredTime: 'Morning (6:00 AM – 9:00 AM)',
    bookingType: 'Free 7-Day Trial',
    message: 'Looking to improve core strength.',
  });
  assert.deepEqual(validErrors, {});
});

test('validateContactForm and staff auth input validation work as expected', () => {
  const contactErrors = validateContactForm({
    name: 'A',
    email: 'nope',
    phone: '999',
    subject: 'Hi',
    message: 'Short',
  });
  assert.ok(contactErrors.name);
  assert.ok(contactErrors.email);
  assert.ok(contactErrors.phone);
  assert.ok(contactErrors.subject);
  assert.ok(contactErrors.message);

  assert.equal(validateStaffAuthInput('staff@fittrack.in', 'strongpass1'), null);
  assert.ok(validateStaffAuthInput('bad', 'short'));
});

test('filterClassSessions filters accurately by day, branch, and category', () => {
  const mondayPeelameduYoga = filterClassSessions(SAMPLE_CLASS_SCHEDULE, {
    day: 'Monday',
    branchId: 'peelamedu-flagship',
    category: 'Yoga',
  });
  assert.equal(mondayPeelameduYoga.length, 1);
  assert.equal(mondayPeelameduYoga[0].className, 'Evening Mobility & Core Yoga');

  const allGrouped = groupSessionsByDay(SAMPLE_CLASS_SCHEDULE);
  assert.ok(allGrouped.Monday.length >= 1);
  assert.ok(allGrouped.Sunday.length >= 1);
});
