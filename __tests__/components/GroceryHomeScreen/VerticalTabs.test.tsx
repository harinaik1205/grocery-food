import { render, screen } from '@testing-library/react-native';
import VerticalTabs from '../../../src/shared/components/VerticalTabs';
import { Provider } from 'react-redux';
import { store } from '../../../src/store';
import { useAppSelector } from '../../../src/store/hooks';

jest.mock('redux-persist', () => ({
  persistStore: jest.fn().mockReturnValue({
    purge: jest.fn(),
  }),
  persistReducer: jest.requireActual('redux-persist').persistReducer,
}));

jest.mock('../../../src/store/hooks.ts', () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(),
}));

type VerticalStateType = 'grocery' | 'restaurant';
const mockUseAppSelector = jest.mocked(useAppSelector);

const setCurrentVertical = (currentVertical: VerticalStateType) => {
  mockUseAppSelector.mockImplementation(selector =>
    selector({ app: { currentVertical } } as Parameters<typeof selector>[0]),
  );
};

const getIcon = (iconName: string) =>
  screen
    .getAllByTestId('lucide-icon')
    .find(icon => icon.props.name === iconName)!;

describe('VerticalTabs', () => {
  it('renders both vertical tabs with their labels and icons', () => {
    render(
      <Provider store={store}>
        <VerticalTabs />
      </Provider>,
    );
    expect(screen.getByText('Grocery')).toBeTruthy();
    expect(screen.getByText('Food')).toBeTruthy();
    const lucideIcons = screen
      .getAllByTestId('lucide-icon')
      .map(icon => icon.props.name);
    expect(lucideIcons).toHaveLength(2);
    expect(lucideIcons).toEqual(['shopping-bag', 'utensils']);
  });

  it('marks Grocery as active when the store vertical is grocery', () => {
    setCurrentVertical('grocery');
    render(
      <Provider store={store}>
        <VerticalTabs />
      </Provider>,
    );
    expect(screen.getByText('Grocery')).toHaveStyle({ color: '#ffffff' });
    expect(getIcon('shopping-bag').props.color).toBe('#FFFFFF');

    expect(screen.getByText('Food')).toHaveStyle({ color: '#D93417' });
    expect(getIcon('utensils').props.color).toBe('#D93417');
  });

  it('marks Food as active when the store vertical is restaurant', () => {
    setCurrentVertical('restaurant');
    render(
      <Provider store={store}>
        <VerticalTabs />
      </Provider>,
    );

    expect(screen.getByText('Food')).toHaveStyle({ color: '#ffffff' });
    expect(getIcon('utensils').props.color).toBe('#FFFFFF');

    expect(screen.getByText('Grocery')).toHaveStyle({ color: '#0F5257' });
    expect(getIcon('shopping-bag').props.color).toBe('#0F5257');
  });
});
