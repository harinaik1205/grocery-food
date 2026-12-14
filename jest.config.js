// jest.config.js (project root)

const modulesToTransform = [
  'react-native', // react-native and react-native-*
  '@react-native', // @react-native/*, @react-native-firebase/*, @react-native-vector-icons/* ...
  '@react-navigation',
  '@reduxjs', // @reduxjs/toolkit
  'react-redux',
  'redux', // redux, redux-thunk, redux-persist
  'immer',
  'reselect',
  'react-native-maps',
].join('|');

module.exports = {
  preset: '@react-native/jest-preset',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    '^.+\\.(ts|tsx)$': 'babel-jest',
  },
  testRegex: '(/__tests__/.*|(\\.|/)(test|spec))\\.(jsx?|tsx?)$',
  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/'],
  collectCoverage: true,
  coverageReporters: ['json', 'text', 'lcov', 'clover'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/app/*.{js,jsx,ts,tsx}',
  ],
  setupFiles: ['./jest.setup.js'],
  // transformIgnorePatterns: [
  //   'node_modules/(?!((jest-)?react-native|@react-native(-community)?|react-redux|@reduxjs/toolkit|immer|redux|redux-thunk|reselect|@react-native)/)',
  // ],
  transformIgnorePatterns: [`node_modules/(?!(jest-)?(${modulesToTransform}))`],
  globals: {
    'ts-jest': {
      babelConfig: true,
    },
  },
  resolver: 'react-native-reanimated/jest/resolver',
};
