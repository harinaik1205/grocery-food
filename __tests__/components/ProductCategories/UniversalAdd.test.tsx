import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import { productsList } from '../../../src/shared/utils/constants';
import { useAppDispatch, useAppSelector } from '../../../src/store/hooks';
import UniversalAdd from '../../../src/features/grocery/explore/components/UniversalAdd';
import {
  addToCart,
  removeFromCart,
} from '../../../src/store/slices/groceryCartSlice';

const mockUseAppSelector = jest.fn();
const mockUseAppDispatch = jest.fn();

const item = {
  _id: '1',
  name: 'Amul Gold Full Cream Fresh Milk',
  image:
    'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/app/assets/products/sliding_images/jpeg/1c0db977-31ab-4d8e-abf3-d42e4a4b4632.jpg?ts=1706182142',
  price: 34,
  discountPrice: 38,
  quantity: '500 ml',
  category: {
    _id: '6a85ddaffb24929c015b7591',
    name: 'Milk, Curd & Paneer',
    image:
      'https://res.cloudinary.com/dponzgerb/image/upload/v1723444869/category/cq7m7yxuttemyb4tkidp.png',
  },
};

jest.mock('../../../src/store/hooks.ts', () => ({
  useAppSelector: (selector: (state: unknown) => unknown) =>
    mockUseAppSelector(selector),
  useAppDispatch: () => mockUseAppDispatch,
}));

const setCart = (items: any) => {
  mockUseAppSelector.mockImplementation(selector =>
    selector({ groceryCart: { items } }),
  );
};

describe('UniversalAdd', () => {
  beforeEach(() => {
    setCart([]);
    jest.spyOn(console, 'log').mockImplementation(() => {});
    setCart([]);
  });

  it('renders correctly', () => {
    render(
      <UniversalAdd item={productsList[0]} title="ADD" variant="default" />,
    );

    expect(screen.getByText('ADD')).toBeOnTheScreen();
    expect(screen.queryByTestId('icon-minus')).toBeNull();
    expect(screen.queryByTestId('icon-plus')).toBeNull();
  });

  it('dispatches addToCart when ADD is pressed', () => {
    render(<UniversalAdd item={item} />);
    fireEvent.press(screen.getByText('ADD'));
    expect(mockUseAppDispatch).toHaveBeenCalledTimes(1);
    expect(mockUseAppDispatch).toHaveBeenCalledWith(addToCart(item));
    waitFor(() => {
      expect(screen.getByText('1')).toBeTruthy();
      expect(screen.getByText('ADD')).toBeNull();
    });
  });
});

describe('when the item already in cart', () => {
  beforeEach(() => {
    setCart([{ ...item, count: 2 }]);
    jest.clearAllMocks();
  });

  it('shows the counter with the correct count and hides ADD', () => {
    const { getByText, queryByText, getByTestId } = render(
      <UniversalAdd item={item} />,
    );

    expect(getByText('2')).toBeTruthy();
    expect(getByTestId('icon-plus')).toBeTruthy();
    expect(getByTestId('icon-minus')).toBeTruthy();
    expect(queryByText('ADD')).toBeNull();
  });

  it('dispatches addToCart(item) when "+" is pressed', () => {
    render(<UniversalAdd item={item} />);

    fireEvent.press(screen.getByTestId('icon-plus'));

    expect(mockUseAppDispatch).toHaveBeenCalledTimes(1);
    expect(mockUseAppDispatch).toHaveBeenCalledWith(addToCart(item));
  });

  it('dispatches addToCart once per press when "+" is tapped repeatedly', () => {
    const { getByTestId } = render(<UniversalAdd item={item} />);

    fireEvent.press(getByTestId('icon-plus'));
    fireEvent.press(getByTestId('icon-plus'));

    expect(mockUseAppDispatch).toHaveBeenCalledTimes(2);
  });

  it('dispatches removeFromCart(item._id) when "-" is pressed', () => {
    const { getByTestId } = render(<UniversalAdd item={item} />);

    fireEvent.press(getByTestId('icon-minus'));

    expect(mockUseAppDispatch).toHaveBeenCalledTimes(1);
    expect(mockUseAppDispatch).toHaveBeenCalledWith(removeFromCart(item._id));
  });
});
