import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import Sidebar from '../../../src/features/grocery/explore/components/SideBar';
import { categories } from '../../../src/shared/utils/constants';

const onPress = jest.fn();

describe('SideBar', () => {
  it('renders correctly', () => {
    const onPress = jest.fn();
    render(
      <Sidebar
        categories={categories}
        selectedCategory={categories[0]}
        onCategoryPress={onPress}
      />,
    );

    for (let category of categories) {
      expect(screen.getByTestId(`${category.name} image`)).toBeTruthy();
      expect(screen.getByText(category.name)).toBeTruthy();
    }
  });

  it('category on press functinality', async () => {
    const onPress = jest.fn();
    render(
      <Sidebar
        categories={categories}
        selectedCategory={categories[0]}
        onCategoryPress={onPress}
      />,
    );
    for (let category of categories) {
      fireEvent.press(screen.getByTestId(`${category._id}`));

      expect(onPress).toHaveBeenCalledTimes(1);
      expect(onPress).toHaveBeenCalledWith(category);

      onPress.mockClear();
    }
  });

  it('applies active styles when a category is pressed', async () => {
    render(
      <Sidebar
        categories={categories}
        selectedCategory={categories[0]}
        onCategoryPress={onPress}
      />,
    );

    const firstCategory = screen.getByText(categories[0].name);
    const inActiveCategory = screen.getByText(categories[1].name);

    fireEvent.press(firstCategory);

    expect(firstCategory).toHaveStyle({
      fontFamily: 'PlusJakartaSans-ExtraBold',
    });
    expect(inActiveCategory).toHaveStyle({
      fontFamily: 'PlusJakartaSans-Regular',
    });
  });
});
