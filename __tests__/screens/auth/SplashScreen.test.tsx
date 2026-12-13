import { act, render, screen } from '@testing-library/react-native';
import SplashScreen from '../../src/features/auth/screens/SplashScreen';
import { persistor, store } from '../../src/store';
import { Provider } from 'react-redux';
import { useAppSelector } from '../../src/store/hooks';
import { navigate, resetAndNavigate } from '../../src/shared/utils/navigation';

jest.mock('../../src/shared/utils/navigation.ts', () => ({
  resetAndNavigate: jest.fn(),
  navigate: jest.fn(),
}));

jest.mock('redux-persist', () => ({
  persistStore: jest.fn().mockReturnValue({
    purge: jest.fn(),
  }),
  persistReducer: jest.requireActual('redux-persist').persistReducer,
}));

jest.mock('../../src/store/hooks', () => ({
  useAppSelector: jest.fn(),
}));

const mockUseAppSelector = jest.mocked(useAppSelector);

const setLoggedIn = (isLoggedIn: boolean) => {
  mockUseAppSelector.mockImplementation(selector =>
    selector({ auth: { isLoggedIn, user: null } } as Parameters<
      typeof selector
    >[0]),
  );
};

describe('SplashScreen', () => {
  beforeEach(() => {
    persistor.purge();
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  it('renders correctly', () => {
    render(
      <Provider store={store}>
        <SplashScreen />
      </Provider>,
    );
    expect(screen.getByTestId('logo')).toBeOnTheScreen();
    expect(screen.getByText('Zesta')).toBeOnTheScreen();
    expect(screen.getByText('Food & groceries, one app')).toBeOnTheScreen();
  });

  it('Navigates to login screen if user is not logged in', () => {
    setLoggedIn(false);
    render(
      <Provider store={store}>
        <SplashScreen />
      </Provider>,
    );

    act(() => {
      jest.advanceTimersByTime(1500);
    });
    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith('login');
  });
  it('Navigates to vertical if user islogged in', () => {
    setLoggedIn(true);
    render(
      <Provider store={store}>
        <SplashScreen />
      </Provider>,
    );

    act(() => {
      jest.advanceTimersByTime(1500);
    });
    expect(resetAndNavigate).toHaveBeenCalledTimes(1);
    expect(resetAndNavigate).toHaveBeenCalledWith('vertical');
  });
});
