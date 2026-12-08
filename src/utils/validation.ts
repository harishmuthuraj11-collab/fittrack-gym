import type { BookingFormValues, ContactFormValues } from '../types/fittrack.ts';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length <= 120 && EMAIL_REGEX.test(trimmed);
}

export function isValidMobile(mobile: string): boolean {
  const trimmed = mobile.trim();
  if (!trimmed || trimmed.length > 24) return false;
  // Allow optional +country code, spaces, hyphens, parentheses; require 10 to 13 digits
  if (!/^[+\d\s()-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits) || /^\d{10}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return digits.length >= 10 && digits.length <= 13;
}

export function validateBookingForm(
  values: BookingFormValues
): Partial<Record<keyof BookingFormValues, string>> {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (values.fullName.trim().length > 100) {
    errors.fullName = 'Full name must be under 100 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!isValidMobile(values.mobile)) {
    errors.mobile = 'Enter a valid 10-digit mobile number (e.g. +91 98765 43210).';
  }

  if (!values.preferredLocation.trim()) {
    errors.preferredLocation = 'Please select a FitTrack studio location.';
  }

  if (!values.interestedProgram.trim()) {
    errors.interestedProgram = 'Please choose a fitness program.';
  }

  if (!values.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred date.';
  }

  if (!values.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred time slot.';
  }

  if (
    values.bookingType !== 'Free 7-Day Trial' &&
    values.bookingType !== 'Personal Training Consultation'
  ) {
    errors.bookingType = 'Please choose a valid booking type.';
  }

  if (values.message.length > 600) {
    errors.message = 'Additional message must be 600 characters or fewer.';
  }

  return errors;
}

export function validateContactForm(
  values: ContactFormValues
): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!isValidMobile(values.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (values.message.length > 1000) {
    errors.message = 'Message must be 1000 characters or fewer.';
  }

  return errors;
}

export function validateStaffAuthInput(email: string, password: string): string | null {
  if (!isValidEmail(email)) {
    return 'Please enter a valid FitTrack staff email address.';
  }
  if (!password || password.length < 8) {
    return 'Password / passcode must be at least 8 characters.';
  }
  if (password.length > 128) {
    return 'Password / passcode is too long.';
  }
  return null;
}
