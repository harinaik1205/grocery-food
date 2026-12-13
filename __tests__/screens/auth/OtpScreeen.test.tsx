import {
  act,
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { OtpScreen } from '../../../src/features/auth/screens';
import { useRoute } from '@react-navigation/native';
import { goBack, replace } from '../../../src/shared/utils/navigation';

jest.mock('@react-navigation/native', () => ({
  useRoute: jest.fn(),
}));

jest.mock('../../../src/shared/utils/navigation.ts', () => ({
  replace: jest.fn(),
  goBack: jest.fn(),
}));

describe('OtpScreen', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  it('renders correctly', () => {
    (useRoute as jest.Mock).mockReturnValue({
      params: {
        phoneNumber: '9398476977',
        confirmation: { confirm: jest.fn() },
      },
    });
    render(<OtpScreen />);
    expect(screen.getByText(/Verify your number/i)).toBeOnTheScreen();
    expect(screen.getByText(/We’ve sent a 6-digit code to/i)).toBeOnTheScreen();
    expect(screen.getByText('+919398476977')).toBeTruthy();
    expect(screen.getByText('Edit')).toBeTruthy();
    expect(screen.getAllByTestId('otp-input')).toHaveLength(6);
    expect(
      screen.getByText('Didn’t get the code? Resend in 00:24'),
    ).toBeTruthy();
    expect(screen.getByTestId('verify-button')).toBeTruthy();
    // expect(screen.getByTestId('loading-indicator')).not.toBeOnTheScreen();
    expect(screen.getByText('Verify & continue')).toBeTruthy();
  });

  it('fills each OTP input with the digit the user enters', () => {
    render(<OtpScreen />);

    const otpDigits = ['1', '2', '3', '4', '5', '6'];
    const inputs = screen.getAllByTestId('otp-input');
    otpDigits.forEach((otp, index) => {
      fireEvent.changeText(inputs[index], otp);
    });

    const updatedInputs = screen.getAllByTestId('otp-input');
    otpDigits.forEach((digit, index) => {
      expect(updatedInputs[index].props.value).toBe(digit);
    });
    expect(screen.getByTestId('verify-button')).not.toBeDisabled();
  });

  it('calls confirm with the entered OTP when Verify & continue is pressed', async () => {
    let resolveConfirm: (value?: unknown) => void = () => {};
    const mockConfirm = jest.fn(
      () =>
        new Promise(resolve => {
          resolveConfirm = resolve;
        }),
    );
    (useRoute as jest.Mock).mockReturnValue({
      params: {
        phoneNumber: '9398476977',
        confirmation: { confirm: mockConfirm },
      },
    });

    render(<OtpScreen />);

    const otpDigits = ['1', '2', '3', '4', '5', '6'];
    const inputs = screen.getAllByTestId('otp-input');
    otpDigits.forEach((otp, index) => {
      fireEvent.changeText(inputs[index], otp);
    });

    const updatedInputs = screen.getAllByTestId('otp-input');
    otpDigits.forEach((digit, index) => {
      expect(updatedInputs[index].props.value).toBe(digit);
    });

    expect(screen.getByText('Verify & continue')).toBeTruthy();
    expect(screen.queryByTestId('loading-indicator')).toBeNull();

    fireEvent.press(screen.getByTestId('verify-button'));
    await waitFor(() => {
      expect(mockConfirm).toHaveBeenCalledTimes(1);
    });
    expect(mockConfirm).toHaveBeenCalledWith(otpDigits.join(''));
    expect(screen.getByTestId('loading-indicator')).toBeOnTheScreen();
    expect(screen.queryByText('Verify & continue')).toBeNull();

    await act(async () => {
      resolveConfirm({ user: { uid: 'user-1' } });
    });
    expect(screen.queryByTestId('loading-indicator')).toBeNull();
    expect(screen.getByText('Verify & continue')).toBeTruthy();
  });
});
