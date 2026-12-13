import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import SavedAddressesEmptyState from '../../../src/features/profile/components/saved-addresses/EmptyState';
import { navigate } from '../../../src/shared/utils/navigation';
import { PROFILE_ROUTES } from '../../../src/app/navigation/ProfileNavigation';
import { setShowPermissionModel } from '../../../src/store/slices/permissionSlice';
import { Provider } from 'react-redux';
import { store } from '../../../src/store';
import AskLocation from '../../../src/shared/components/AskLocation';
import { useAppSelector } from '../../../src/store/hooks';

const mockCheckPermissions = jest.fn();
const mockRequestLocation = jest.fn();
const mockDispatch = jest.fn();

jest.mock('../../../src/shared/hooks/usePermissions.tsx', () => ({
  default: () => ({
    checkPermissions: mockCheckPermissions,
    requestLocation: mockRequestLocation,
  }),
  __esModule: true,
}));

jest.mock('../../../src/shared/utils/navigation.ts', () => ({
  navigate: jest.fn(),
}));

jest.mock('../../../src/store/hooks.ts', () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: jest.fn(),
}));

const mockUseAppSelector = jest.mocked(useAppSelector);
const setShowModel = (value: boolean) => {
  mockUseAppSelector.mockImplementation(selector =>
    selector({
      ...store.getState(),
      permission: { showPermissionModel: value },
    }),
  );
};

describe('SavedAddressesEmptyState', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    render(<SavedAddressesEmptyState />);
    expect(screen.getByLabelText('No Saved Addresses Image')).toBeOnTheScreen();
    expect(screen.getByText('No saved addresses')).toBeTruthy();
    expect(
      screen.getByText(
        'Add your home, work or any place you order from, so checkout is just a tap away.',
      ),
    ).toBeTruthy();
    expect(screen.getByText('Add new address')).toBeTruthy();
    expect(screen.getByText('Use current location')).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'Add new address' }),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: 'Use current location' }),
    ).toBeOnTheScreen();
  });

  it('navigates correctly when user presses on add address button', async () => {
    mockCheckPermissions.mockResolvedValue('granted');

    render(<SavedAddressesEmptyState />);

    const addAddressBtn = screen.getByRole('button', {
      name: 'Add new address',
    });

    fireEvent.press(addAddressBtn);

    await waitFor(() => {
      expect(navigate).toHaveBeenCalledTimes(1);
    });
    expect(mockCheckPermissions).toHaveBeenCalledWith('location');
    expect(navigate).toHaveBeenCalledWith(PROFILE_ROUTES.SELECT_LOCATION);
    expect(mockRequestLocation).not.toHaveBeenCalled();
  });

  it('shows the permission modal when permission is denied then blocked', async () => {
    mockCheckPermissions.mockResolvedValue('denied');
    mockRequestLocation.mockResolvedValue('blocked');

    render(<SavedAddressesEmptyState />);

    const addAddressBtn = screen.getByRole('button', {
      name: 'Add new address',
    });
    fireEvent.press(addAddressBtn);
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(setShowPermissionModel(true));
    });
    expect(mockRequestLocation).toHaveBeenCalledTimes(1);
    expect(navigate).not.toHaveBeenCalled();
  });
});
