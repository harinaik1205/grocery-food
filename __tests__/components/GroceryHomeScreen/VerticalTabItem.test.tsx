import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import VerticalTabItem from '../../../src/shared/components/VerticalTabItem';
import { Provider } from 'react-redux';
import { store } from '../../../src/store';
import { FONTS } from '../../../src/shared/utils/constants';

jest.mock('redux-persist', () => ({
  persistStore: jest.fn().mockReturnValue({
    purge: jest.fn(),
  }),
  persistReducer: jest.requireActual('redux-persist').persistReducer,
}));

jest.mock('../../../src/shared/hooks/useColorTheme.ts', () => ({
  useColorTheme: () => ({
    brand: '#D93417',
    brandDark: '#B34700',
    white: '#FFFFFF',
  }),
}));

jest.mock('../../../src/shared/utils/constants.ts', () => ({
  FONTS: { extraBold: 'PlusJakartaSans-ExtraBold' },
}));

const renderTab = (isActive: boolean, onPress = jest.fn()) => {
  render(
    <Provider store={store}>
      <VerticalTabItem
        label="Grocery"
        iconName="shopping-bag"
        isActive={isActive}
        onPress={onPress}
      />
      ,
    </Provider>,
  );
  return onPress;
};

describe('VerticalTabItem', () => {
  it('renders an active grocery tab', () => {
    renderTab(false);
    const lucideIcon = screen.getByTestId('lucide-icon');
    expect(lucideIcon.props.name).toBe('shopping-bag');
    expect(screen.getByText('Grocery')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = renderTab(false);
    fireEvent.press(screen.getByText('Grocery'));
    expect(onPress).toHaveBeenCalled();
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('uses white icon color when active', () => {
    renderTab(true);
    const lucideIcon = screen.getByTestId('lucide-icon');
    expect(lucideIcon.props.color).toBe('#FFFFFF');
    expect(screen.getByText('Grocery')).toHaveStyle({ color: '#ffff' });
  });
  it('uses brand icon color when inactive', () => {
    renderTab(false);
    const lucideIcon = screen.getByTestId('lucide-icon');
    expect(lucideIcon.props.color).toBe('#D93417');
    expect(screen.getByText('Grocery')).toHaveStyle({ color: '#D93417' });
  });
});
