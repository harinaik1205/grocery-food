import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  AddAddressDetails,
  ProfileScreen,
  SavedAddresses,
  SelectLocationScreen,
} from '../../features/profile/screens';

export const PROFILE_ROUTES = {
  PROFILE: 'ProfileScreen',
  SAVED_ADDRESS: 'SavedAddress',
  SELECT_LOCATION: 'SelectLocation',
  ADD_ADDRESS_DETAILS: 'AddAddressDetails',
};
const Stack = createNativeStackNavigator();

const ProfileStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="ProfileScreen"
    >
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="SavedAddress" component={SavedAddresses} />
      <Stack.Screen
        name={PROFILE_ROUTES.SELECT_LOCATION}
        component={SelectLocationScreen}
      />
      <Stack.Screen
        name={PROFILE_ROUTES.ADD_ADDRESS_DETAILS}
        component={AddAddressDetails}
      />
    </Stack.Navigator>
  );
};

export default ProfileStack;
