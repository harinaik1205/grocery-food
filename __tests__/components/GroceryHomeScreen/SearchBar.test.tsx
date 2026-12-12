import { act, fireEvent, render, screen } from '@testing-library/react-native';
import SearchBar from '../../../src/shared/components/SearchBar';
import { Provider } from 'react-redux';
import { store } from '../../../src/store';
import { Animated } from 'react-native';

jest.mock('../../../src/shared/hooks/useColorTheme.ts', () => ({
  useColorTheme: () => ({
    brand: '#FF6B00',
    brandDark: '#B34700',
    border: '#E0E0E0',
  }),
}));

jest.mock('../../../src/shared/utils/constants.ts', () => ({
  COLORS: {
    ink: '#111111',
    white: '#FFFFFF',
    placeholder: '#888888',
    divider: '#CCCCCC',
  },
  FONTS: { semiBold: 'Font-SemiBold' },
}));

describe('SearchBar', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the default prefix and the first default word', () => {
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>,
    );
    expect(screen.getByText('Search')).toBeTruthy();
    expect(screen.getByText('"Milk"')).toBeTruthy();
  });

  it('renders the search and mic icons with the ink color', () => {
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>,
    );

    const icons = screen.getAllByTestId('Ionicons');
    expect(icons).toHaveLength(2);
    expect(icons.map(icon => icon.props.name)).toEqual(['search', 'mic']);
    icons.forEach(icon => {
      expect(icon.props.color).toBe('#111111'); // COLORS.ink from our mock
      expect(icon.props.size).toBe(22);
    });
  });

  it('exposed as a search control with default label and calls onPress', () => {
    const onPress = jest.fn();
    render(
      <Provider store={store}>
        <SearchBar onPress={onPress} />
      </Provider>,
    );

    const bar = screen.getByRole('search');
    expect(bar.props.accessibilityLabel).toBe('Search for “Milk”');

    fireEvent.press(bar);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('word rotation', () => {
  let timingSpy: jest.SpyInstance;
  let start: jest.Mock;

  beforeEach(() => {
    jest.useFakeTimers();

    start = jest.fn();
    timingSpy = jest.spyOn(Animated, 'timing').mockImplementation(() => ({
      start,
      stop: jest.fn(),
      reset: jest.fn(),
    }));
  });

  afterEach(() => {
    timingSpy.mockRestore();
    jest.useRealTimers();
  });

  it('slides the word out, swaps it, slides the next one in, and wraps around', () => {
    render(
      <Provider store={store}>
        <SearchBar words={['Milk', 'Chips']} />
      </Provider>,
    );

    act(() => {
      jest.advanceTimersByTime(2999);
    });

    expect(Animated.timing).not.toHaveBeenCalled();
    expect(screen.getByText('"Milk"')).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(1);
    });

    expect(Animated.timing).toHaveBeenCalled();
    expect(Animated.timing).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.objectContaining({
        toValue: 1,
        duration: 250,
        easing: expect.any(Function),
        useNativeDriver: true,
      }),
    );

    expect(start).toHaveBeenCalledTimes(1);
    expect(screen.getByText('"Milk"')).toBeTruthy();

    const onExitFinished = start.mock.calls[0][0];
    act(() => {
      onExitFinished({ finished: true });
    });

    expect(screen.getByText('"Chips"')).toBeTruthy();
    expect(Animated.timing).toHaveBeenCalledTimes(2);
    expect(Animated.timing).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.objectContaining({
        toValue: 0,
        duration: 250,
        easing: expect.any(Function),
        useNativeDriver: true,
      }),
    );

    expect(start).toHaveBeenCalledTimes(2);

    // 4) Next cycle: after the last word it wraps back to the first one.
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    const onSecondExitFinished = start.mock.calls[2][0];
    act(() => {
      onSecondExitFinished({ finished: true });
    });
    expect(screen.getByText('"Milk"')).toBeTruthy();
  });
});
