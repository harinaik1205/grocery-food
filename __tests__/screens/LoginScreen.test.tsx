import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';
import { LoginScreen } from '../../src/features/auth/screens';
import {
  navigate,
  replace,
  resetAndNavigate,
} from '../../src/shared/utils/navigation';

jest.mock('../../src/shared/utils/navigation.ts', () => ({
  resetAndNavigate: jest.fn(),
  navigate: jest.fn(),
  replace: jest.fn(),
}));

describe('LoginScreen', () => {
  it('renders correctly', () => {
    render(<LoginScreen />);
    expect(screen.getByText('Login or Signup')).toBeOnTheScreen();
    expect(
      screen.getByText(/Enter your mobile number to get an otp/i),
    ).toBeOnTheScreen();

    expect(
      screen.getByPlaceholderText('Enter your mobile number'),
    ).toBeOnTheScreen();

    expect(screen.getByText('Continue')).toBeOnTheScreen();
    expect(screen.getByText(/continue with google/i)).toBeOnTheScreen();
    expect(screen.getByText(/continue with facebook/i)).toBeOnTheScreen();
  });

  it('phone input updates when user types in the input field', () => {
    render(<LoginScreen />);
    const phoneInput = screen.getByPlaceholderText('Enter your mobile number');
    expect(phoneInput).toBeOnTheScreen();
    expect(phoneInput.props.value).toBe('');
    fireEvent.changeText(phoneInput, '9988776655');
    expect(phoneInput.props.value).toBe('9988776655');
  });
});
