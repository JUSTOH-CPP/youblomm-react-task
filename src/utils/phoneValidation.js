export const DEMO_PHONE = '+254712345678';

export function validatePhone(phone) {
  if (!phone.trim()) {
    return 'Enter your mobile number to continue.';
  }

  if (!/^\+254\d{9}$/.test(phone)) {
    return 'Use a valid Kenyan number beginning with +254.';
  }

  if (phone !== DEMO_PHONE) {
    return 'For this demo, use the sample member number shown below.';
  }

  return null;
}
