import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('student finance and record panels distinguish failed reads from successful empty results', async () => {
  const page = await readFile(new URL('../app/student/page.tsx', import.meta.url), 'utf8');

  // Both the primary payment read and its legacy fallback must succeed before
  // the dashboard can claim there are no pending payments or submissions.
  assert.ok(page.includes('let paymentDataError = paymentResult.error'));
  assert.ok(page.includes('paymentDataError=fallback.error'));
  assert.ok(page.includes('const paymentDataUnavailable = Boolean(paymentDataError)'));
  assert.ok(page.includes("paymentDataUnavailable ? null : (payments ?? []).filter"));
  assert.ok(page.includes("pendingCount === null ? '—' : pendingCount"));
  assert.ok(page.includes('Payment history could not be loaded'));

  // Unknown payment/application/instruction state must not invite a duplicate
  // transfer or a new application based on incomplete records.
  assert.ok(page.includes('Payment history could not be verified. Do not submit another payment reference'));
  assert.ok(page.includes('Payment instructions are unavailable. Contact the academy before sending money.'));
  assert.ok(page.includes('!isActive && !initialPending && !applicationsUnavailable'));

  // Secondary student-facing records must not turn read failures into false
  // empty states or zero attendance.
  assert.ok(page.includes('announcementsUnavailable?<p className="form-error"'));
  assert.ok(page.includes('feedbackUnavailable?<p className="form-error"'));
  assert.ok(page.includes('Your application status could not be verified.'));
  assert.ok(page.includes('attendanceUnavailable ? <p className="form-error"'));
});

test('student dashboard distinguishes an unavailable profile read from a non-student role', async () => {
  const page = await readFile(new URL('../app/student/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes('data: profile, error: profileError'));
  assert.ok(page.includes(".eq('id', user.id).maybeSingle()"));
  assert.ok(page.includes('if (profileError)'));
  assert.ok(page.includes('Your account role could not be verified.'));
  assert.ok(page.includes('Student records and payment actions are hidden'));
  assert.ok(page.includes("if (!profile) redirect('/portal')"));
  assert.ok(page.includes("if (profile.role !== 'student') redirect('/portal')"));
});

test('student dashboard withholds tuition payment when only legacy enrollment fields are available', async () => {
  const page = await readFile(new URL('../app/student/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes('const enrollmentPaymentDetailsUnavailable = Boolean(enrollmentResult.error)'));
  assert.ok(page.includes('enrollmentPaymentDetailsUnavailable ? null : enrollment?.delivery_mode'));
  assert.ok(page.includes('Enrollment format and tuition details unavailable'));
  assert.ok(page.includes('Do not submit a tuition payment until the academy confirms the correct details.'));
  assert.ok(page.includes('enrollmentPaymentDetailsUnavailable ? <p className="form-error"'));
});
