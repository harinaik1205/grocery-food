// jest.setup.js

jest.mock('react-native-worklets', () =>
  require('react-native-worklets/src/mock'),
);

jest.mock('@react-native-community/geolocation', () => {
  const mockGeolocation = {
    setRNConfiguration: jest.fn(),
    requestAuthorization: jest.fn(success => success && success()),
    getCurrentPosition: jest.fn(success =>
      success({
        coords: {
          latitude: 17.385,
          longitude: 78.4867,
          altitude: 0,
          accuracy: 5,
          altitudeAccuracy: 5,
          heading: 0,
          speed: 0,
        },
        timestamp: Date.now(),
      }),
    ),
    watchPosition: jest.fn(() => 1),
    clearWatch: jest.fn(),
    stopObserving: jest.fn(),
  };

  return {
    __esModule: true,
    default: mockGeolocation,
    ...mockGeolocation,
  };
});

jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View } = require('react-native');

  const MockMapView = React.forwardRef((props, ref) => {
    React.useImperativeHandle(ref, () => ({
      animateToRegion: jest.fn(),
      animateCamera: jest.fn(),
      fitToCoordinates: jest.fn(),
      fitToElements: jest.fn(),
      getCamera: jest.fn().mockResolvedValue({}),
      getMapBoundaries: jest.fn().mockResolvedValue({}),
      pointForCoordinate: jest.fn().mockResolvedValue({ x: 0, y: 0 }),
    }));
    return React.createElement(
      View,
      { testID: 'map-view', ...props },
      props.children,
    );
  });
  MockMapView.displayName = 'MapView';

  const makeMock = name => {
    const Comp = props =>
      React.createElement(
        View,
        { testID: name.toLowerCase(), ...props },
        props.children,
      );
    Comp.displayName = name;
    return Comp;
  };

  return {
    __esModule: true,
    default: MockMapView,
    MapView: MockMapView,
    Marker: makeMock('Marker'),
    Callout: makeMock('Callout'),
    Polyline: makeMock('Polyline'),
    Polygon: makeMock('Polygon'),
    Circle: makeMock('Circle'),
    Overlay: makeMock('Overlay'),
    Heatmap: makeMock('Heatmap'),
    PROVIDER_GOOGLE: 'google',
    PROVIDER_DEFAULT: null,
  };
});

jest.mock('react-native-permissions', () =>
  require('react-native-permissions/mock'),
);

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

require('react-native-reanimated').setUpTests();

jest.mock('react-native-share', () => ({
  __esModule: true,
  default: {
    open: jest.fn().mockResolvedValue({ success: true, message: '' }),
    shareSingle: jest.fn().mockResolvedValue({ success: true, message: '' }),
    isPackageInstalled: jest.fn().mockResolvedValue({
      isInstalled: false,
      message: 'Package is not Installed',
    }),
    Social: { EMAIL: 'email', WHATSAPP: 'whatsapp', INSTAGRAM: 'instagram' },
  },
}));
