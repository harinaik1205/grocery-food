import Share from 'react-native-share';
import ProductCategories from '../../../src/features/grocery/explore/screens/ProductCategories';
import {
  getAllCategories,
  getProductsByCategoryId,
} from '../../../src/features/grocery/explore/services/productServices';
import { goBack } from '../../../src/shared/utils/navigation';
import { mockCategoriesResponse } from '../../fixtures/categories';
import { mockProductsResponse } from '../../fixtures/products';
import {
  act,
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';

jest.mock(
  '../../../src/features/grocery/explore/services/productServices.ts',
  () => ({
    getAllCategories: jest.fn(),
    getProductsByCategoryId: jest.fn(),
  }),
);

jest.mock('../../../src/shared/utils/navigation.ts', () => ({
  goBack: jest.fn(),
  navigate: jest.fn(),
}));

// Mock Sidebar
jest.mock(
  '../../../src/features/grocery/explore/components/SideBar.tsx',
  () => {
    const React = require('react');
    const { View, Text, Pressable } = require('react-native');

    return ({ categories, selectedCategory, onCategoryPress }: any) =>
      React.createElement(
        View,
        { testID: 'sidebar' },
        categories.map((category: any) =>
          React.createElement(
            Pressable,
            {
              key: category._id,
              testID: `category-${category._id}`,
              onPress: () => onCategoryPress(category),
            },
            React.createElement(
              Text,
              null,
              `${category.name}${
                selectedCategory?._id === category._id ? '-selected' : ''
              }`,
            ),
          ),
        ),
      );
  },
);

// Mock ProductList
jest.mock(
  '../../../src/features/grocery/explore/components/ProductsList.tsx',
  () => {
    const React = require('react');
    const { View, Text } = require('react-native');

    return ({ products }: any) =>
      React.createElement(
        View,
        { testID: 'product-list' },
        products.map((product: any) =>
          React.createElement(Text, { key: product._id }, product.name),
        ),
      );
  },
);

const mockedGetAllCategories = jest.mocked(getAllCategories);
const mockedGetProductsByCategoryId = jest.mocked(getProductsByCategoryId);
const mockedGoBack = jest.mocked(goBack);
const mockedShare = jest.mocked(Share.open);

const renderAndWait = async () => {
  const result = render(<ProductCategories />);

  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });

  return result;
};

describe('ProductCategories Screen', () => {
  beforeEach(async () => {
    jest.clearAllMocks();

    mockedGetAllCategories.mockResolvedValue(mockCategoriesResponse as any);

    mockedGetProductsByCategoryId.mockResolvedValue(
      mockProductsResponse as any,
    );
  });

  it('shows loading indicator while fetching categories', () => {
    mockedGetAllCategories.mockReturnValue(new Promise(() => {}) as any);

    const { queryByTestId } = render(<ProductCategories />);

    expect(queryByTestId('loading-indicator')).toBeOnTheScreen();
  });

  it('calls getAllCategories when screen mounts', async () => {
    await renderAndWait();
    await waitFor(() => {
      expect(mockedGetAllCategories).toHaveBeenCalledTimes(1);
    });
  });

  it('selects the first category after fetching categories', async () => {
    await renderAndWait();

    await waitFor(() => {
      expect(screen.getByText('Milk, Curd & Paneer-selected')).toBeTruthy();
    });

    await waitFor(() => {
      expect(mockedGetProductsByCategoryId).toHaveBeenCalled();
    });

    await waitFor(() => {
      expect(screen.getByTestId('product-list')).toBeOnTheScreen();
    });
  });

  it('fetches products for the initially selected category', async () => {
    await renderAndWait();

    await waitFor(() => {
      expect(mockedGetProductsByCategoryId).toHaveBeenCalledWith(
        mockCategoriesResponse.categories[0]._id,
      );
    });
  });

  // 6. Render products
  it('renders fetched products', async () => {
    await renderAndWait();

    await waitFor(() => {
      expect(screen.getByText('Amul Gold Cream Milk')).toBeTruthy();
      expect(screen.getByText('BranO Plus Brown Bread')).toBeTruthy();
      expect(screen.getByText('Nestle Milkmaid')).toBeTruthy();
    });
  });

  it('fetches products when another category is selected', async () => {
    await renderAndWait();

    const user = userEvent.setup();
    await waitFor(() => {
      expect(mockedGetProductsByCategoryId).toHaveBeenCalledTimes(1);
    });

    await user.press(
      screen.getByTestId(
        `category-${mockCategoriesResponse.categories[1]._id}`,
      ),
    );

    await waitFor(() => {
      expect(mockedGetProductsByCategoryId).toHaveBeenCalledWith(
        mockCategoriesResponse.categories[1]._id,
      );
    });
  });
});
