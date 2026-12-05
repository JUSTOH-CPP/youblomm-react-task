import { DEMO_PHONE, validatePhone } from '@/utils/phoneValidation';

describe('validatePhone', () => {
  it('accepts the demo phone number', () => {
    expect(validatePhone(DEMO_PHONE)).toBeNull();
  });

  it('rejects numbers without the Kenyan country code', () => {
    expect(validatePhone('0712345678')).toContain('+254');
  });
});
