import { act, fireEvent, render, screen } from '@testing-library/react';
import App from '@/App';

beforeEach(() => {
  window.localStorage.clear();
  window.location.hash = '';
});

afterEach(() => {
  jest.useRealTimers();
});

describe('YouBloom app', () => {
  it('shows validation for an invalid phone number', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/mobile number/i), {
      target: { value: '0712345678' },
    });
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/valid kenyan number beginning with \+254/i);
  });

  it('accepts the demo phone and opens the directory', () => {
    jest.useFakeTimers();
    render(<App />);

    fireEvent.change(screen.getByLabelText(/mobile number/i), {
      target: { value: '+254712345678' },
    });
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));

    act(() => {
      jest.runAllTimers();
    });

    expect(window.localStorage.getItem('youbloom-authenticated')).toBe('true');
    expect(window.location.hash).toBe('#/directory');
  });
});
