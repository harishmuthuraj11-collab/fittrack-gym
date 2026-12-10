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

  assert.equal(isValidMobile('+91 8023634512'), true);
  assert.equal(isValidMobile('8023634512'), true);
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
    bookingType: 'Free Trial',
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
    mobile: '+91 8023634512',
    preferredLocation: 'FitTrack Coimbatore – Avinashi Road',
    interestedProgram: 'Strength Training',
    preferredDate: '2026-12-10',
    preferredTime: 'Morning (06:00 AM – 09:00 AM)',
    bookingType: 'Free Trial',
    message: 'Looking to improve core strength.',
  });
  assert.deepEqual(validErrors, {});
});

test('validateContactForm and staff auth input validation work as expected', () => {
  const contactErrors = validateContactForm({
    name: 'A',
    email: 'nope',
    phone: '999',
    preferredLocation: '',
    subject: '',
    message: 'Short',
  });
  assert.ok(contactErrors.name);
  assert.ok(contactErrors.email);
  assert.ok(contactErrors.phone);
  assert.ok(contactErrors.preferredLocation);
  assert.ok(contactErrors.message);

  assert.equal(validateStaffAuthInput('staff@fittrack.in', 'strongpass1'), null);
  assert.ok(validateStaffAuthInput('bad', 'short'));
});

test('filterClassSessions filters accurately by day, period, branch, and category', () => {
  const mondayMorningStrength = filterClassSessions(SAMPLE_CLASS_SCHEDULE, {
    day: 'Monday',
    branchId: 'coimbatore-avinashi',
    category: 'Strength Training',
    period: 'Morning',
  });
  assert.equal(mondayMorningStrength.length, 1);
  assert.equal(mondayMorningStrength[0].time, '06:30 AM');

  const allGrouped = groupSessionsByDay(SAMPLE_CLASS_SCHEDULE);
  assert.ok(allGrouped.Monday.length >= 1);
  assert.ok(allGrouped.Saturday.length >= 1);
});
