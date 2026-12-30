import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  hasValidationErrors,
  isValidEmail,
  validateContactForm,
} from './contact';

test('isValidEmail accepts standard email addresses and rejects malformed ones', () => {
  assert.equal(isValidEmail('user@example.com'), true);
  assert.equal(isValidEmail('  amitj8186@gmail.com  '), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('user@domain'), false);
  assert.equal(isValidEmail(''), false);
});

test('validateContactForm flags missing or short fields', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    topic: 'App Support',
    message: 'Hi',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test('validateContactForm passes for valid submission values', () => {
  const errors = validateContactForm({
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    topic: 'App Support',
    message: 'I have a quick question about Car Escape on Android.',
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('buildMailtoUrl encodes recipient, subject, and message cleanly without plus signs', () => {
  const url = buildMailtoUrl('amitj8186@gmail.com', {
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    topic: 'Data Deletion',
    message: 'Please remove my support inquiry email.',
  });

  assert.ok(url.startsWith('mailto:amitj8186@gmail.com?'));
  assert.ok(!url.includes('+'));
  assert.ok(decodeURIComponent(url).includes('Data Deletion'));
  assert.ok(decodeURIComponent(url).includes('Rahul Sharma'));
});
