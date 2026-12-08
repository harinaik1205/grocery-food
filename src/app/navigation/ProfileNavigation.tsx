import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileScreen, SavedAddresses } from '../../features/profile/screens';

export const PROFILE_ROUTES = {
  PROFILE: 'ProfileScreen',
  SAVED_ADDRESS: 'SavedAddress',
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
    </Stack.Navigator>
  );
};

export default ProfileStack;
