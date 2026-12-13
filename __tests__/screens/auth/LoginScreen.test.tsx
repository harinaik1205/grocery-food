import {
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { LoginScreen } from '../../../src/features/auth/screens';
import {
  navigate,
  replace,
  resetAndNavigate,
} from '../../../src/shared/utils/navigation';
import {
  FacebookAuthProvider,
  getAuth,
  GoogleAuthProvider,
  ProviderId,
  signInWithCredential,
  signInWithPhoneNumber,
} from '@react-native-firebase/auth';
import {
  GoogleOneTapSignIn,
  isNoSavedCredentialFoundResponse,
  isSuccessResponse,
} from 'react-native-nitro-google-signin';
import { AccessToken, LoginManager } from 'react-native-fbsdk-next';

jest.mock('../../../src/shared/utils/navigation.ts', () => ({
  resetAndNavigate: jest.fn(),
  navigate: jest.fn(),
  replace: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
  signInWithPhoneNumber: jest.fn(),
  getAuth: jest.fn(),
  signInWithCredential: jest.fn(),
  GoogleAuthProvider: { credential: jest.fn() },
  FacebookAuthProvider: { credential: jest.fn() },
}));

jest.mock('react-native-nitro-google-signin', () => ({
  GoogleOneTapSignIn: {
    configure: jest.fn(),
    checkPlayServices: jest.fn(),
    signIn: jest.fn(),
    createAccount: jest.fn(),
    presentExplicitSignIn: jest.fn(),
  },
  isNoSavedCredentialFoundResponse: jest.fn(),
  isSuccessResponse: jest.fn(),
}));

jest.mock('react-native-config', () => ({
  WEB_CLIENT_ID: 'test-web-client-id',
}));

jest.mock('react-native-fbsdk-next', () => ({
  AccessToken: { getCurrentAccessToken: jest.fn() },
  LoginManager: { logInWithPermissions: jest.fn() },
}));

const mockSignInWithPhoneNumber = jest.mocked(signInWithPhoneNumber);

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

  it('shoudl call handle signin with phone number', async () => {
    const mockAuth = { name: 'mock-auth' };
    const mockConfirmation = { confirm: jest.fn() };
    (getAuth as jest.Mock).mockReturnValue(mockAuth);
    (signInWithPhoneNumber as jest.Mock).mockResolvedValue(mockConfirmation);
    render(<LoginScreen />);

    const phoneInput = screen.getByPlaceholderText('Enter your mobile number');
    const continueBtn = screen.getByTestId('continue-btn');

    expect(phoneInput).toBeOnTheScreen();
    expect(continueBtn).toBeOnTheScreen();
    fireEvent.changeText(phoneInput, '9398476977');
    expect(phoneInput.props.value).toBe('9398476977');
    fireEvent.press(continueBtn);
    expect(mockSignInWithPhoneNumber).toHaveBeenCalledWith(
      mockAuth,
      `+91${9398476977}`,
    );
    await waitFor(() => {
      expect(mockSignInWithPhoneNumber).toHaveBeenCalledTimes(1);
    });
    expect(navigate).toHaveBeenCalledWith('otp', {
      phoneNumber: '9398476977',
      confirmation: mockConfirmation,
    });

    await waitFor(() => {
      expect(navigate).toHaveBeenCalledTimes(1);
    });
  });
});

describe('social auth', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  it('Google signin', async () => {
    const mockAuth = { name: 'mock-auth' };
    const mockGoogleCredentail = { providerId: 'google.com' };
    const mockGoogleResponse = {
      type: 'success',
      data: { idToken: 'mock-id-token' },
    };

    (getAuth as jest.Mock).mockReturnValue(mockAuth);
    (GoogleOneTapSignIn.checkPlayServices as jest.Mock).mockResolvedValue(true);
    (GoogleOneTapSignIn.signIn as jest.Mock).mockResolvedValue(
      mockGoogleResponse,
    );
    (isNoSavedCredentialFoundResponse as jest.Mock).mockReturnValue(false);
    (isSuccessResponse as unknown as jest.Mock).mockReturnValue(true);
    (GoogleAuthProvider.credential as jest.Mock).mockReturnValue(
      mockGoogleCredentail,
    );
    (signInWithCredential as jest.Mock).mockResolvedValue({
      user: { uid: 'user-1' },
    });

    render(<LoginScreen />);
    fireEvent.press(screen.getByTestId('google-signin'));

    await waitFor(() => {
      expect(signInWithCredential).toHaveBeenCalledTimes(1);
    });
    expect(GoogleOneTapSignIn.checkPlayServices).toHaveBeenCalledTimes(1);
    expect(GoogleOneTapSignIn.signIn).toHaveBeenCalledTimes(1);
    expect(GoogleAuthProvider.credential).toHaveBeenCalledWith('mock-id-token');
    expect(signInWithCredential).toHaveBeenCalledWith(
      mockAuth,
      mockGoogleCredentail,
    );
  });

  it('Facebook sign in', async () => {
    const mockAuth = { name: 'mock-auth' };

    (getAuth as jest.Mock).mockReturnValue(mockAuth);
    (LoginManager.logInWithPermissions as jest.Mock).mockResolvedValue({
      isCancelled: false,
    });
    (AccessToken.getCurrentAccessToken as jest.Mock).mockResolvedValue({
      accessToken: 'access-token',
    });
    (FacebookAuthProvider.credential as jest.Mock).mockReturnValue({
      providerId: 'facebook.com',
    });
    (signInWithCredential as jest.Mock).mockResolvedValue({
      user: { uid: 'user-1' },
    });

    render(<LoginScreen />);
    fireEvent.press(screen.getByText(/continue with facebook/i));

    await waitFor(() => {
      expect(signInWithCredential).toHaveBeenCalledTimes(1);
    });
    expect(LoginManager.logInWithPermissions).toHaveBeenCalledWith([
      'public_profile',
      'email',
    ]);
    expect(AccessToken.getCurrentAccessToken).toHaveBeenCalledTimes(1);
    expect(FacebookAuthProvider.credential).toHaveBeenCalledWith(
      'access-token',
    );
    expect(signInWithCredential).toHaveBeenCalledWith(mockAuth, {
      providerId: 'facebook.com',
    });
  });
});
