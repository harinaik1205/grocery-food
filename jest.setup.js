// jest.setup.js
jest.mock('react-native-mmkv', () => {
  const createMMKV = () => {
    const store = new Map();
    return {
      set: (key, value) => store.set(key, value),
      getString: key => (store.has(key) ? String(store.get(key)) : undefined),
      getNumber: key => store.get(key),
      getBoolean: key => store.get(key),
      contains: key => store.has(key),
      remove: key => store.delete(key),
      delete: key => store.delete(key), // older API name
      getAllKeys: () => Array.from(store.keys()),
      clearAll: () => store.clear(),
    };
  };
  return { createMMKV };
});

// Icons
jest.mock('@react-native-vector-icons/lucide', () => ({
  __esModule: true,
  default: 'Icon',
}));
jest.mock('@react-native-vector-icons/feather', () => ({
  __esModule: true,
  default: 'Icon',
}));
jest.mock('@react-native-vector-icons/ionicons', () => ({
  __esModule: true,
  default: 'Icon',
}));

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('react-native-config', () => ({
  __esModule: true,
  default: { WEB_CLIENT_ID: 'test-web-client-id' },
}));

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  onAuthStateChanged: jest.fn(() => jest.fn()),
  signInWithPhoneNumber: jest.fn(),
  signInWithCredential: jest.fn(),
  GoogleAuthProvider: { credential: jest.fn() },
  FacebookAuthProvider: { credential: jest.fn() },
}));

jest.mock('react-native-nitro-google-signin', () => ({
  GoogleOneTapSignIn: {
    configure: jest.fn(),
    checkPlayServices: jest.fn(),
    signIn: jest.fn(),
    createAccount: jest.fn(),
    presentExplicitSignIn: jest.fn(),
  },
  isNoSavedCredentialFoundResponse: jest.fn(),
  isSuccessResponse: jest.fn(),
}));

jest.mock('react-native-fbsdk-next', () => ({
  AccessToken: { getCurrentAccessToken: jest.fn() },
  LoginManager: { logInWithPermissions: jest.fn() },
}));

jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: { View },
    useSharedValue: jest.fn(initial => ({ value: initial })),
    useAnimatedStyle: jest.fn(callback => callback()),
    interpolateColor: jest.fn(() => 'interpolated-color'),
  };
});
