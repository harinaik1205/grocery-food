import { fireEvent, render, screen } from '@testing-library/react-native';
import ProductItem from '../../../src/features/grocery/explore/components/ProductItem';
import { productsList } from '../../../src/shared/utils/constants';
import { useAppDispatch, useAppSelector } from '../../../src/store/hooks';
import { navigate } from '../../../src/shared/utils/navigation';
const item = productsList[0];

jest.mock('../../../src/shared/utils/navigation.ts', () => ({
  navigate: jest.fn(),
}));

jest.mock('../../../src/store/hooks.ts', () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(),
}));

describe('ProductItem', () => {
  beforeEach(() => {
    jest.mocked(useAppSelector).mockReturnValue(productsList);
  });
  it('renders correctly', () => {
    render(<ProductItem item={item} index={0} />);

    expect(screen.getByLabelText(`${item.name}-image`)).toBeOnTheScreen();
    expect(screen.getByText(item.name)).toBeOnTheScreen();
    expect(screen.getByText('16 MINS')).toBeOnTheScreen();
    expect(screen.getByText(`₹${item.price}`)).toBeOnTheScreen();
    expect(screen.getByText(`₹${item.discountPrice}`)).toBeOnTheScreen();
    expect(screen.getByTestId('UniversalAdd')).toBeOnTheScreen();
  });

  it('should navigate to product details screen', () => {
    render(<ProductItem item={item} index={0} />);
    const productItemCard = screen.getByTestId('product-item-card');
    fireEvent.press(productItemCard);
    expect(navigate).toHaveBeenCalledWith('ProductDetails', {
      productId: item.id,
    });
  });
});
