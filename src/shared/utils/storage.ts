// import { createMMKV } from 'react-native-mmkv';

// export const storage = createMMKV({
//   id: 'my-app-storage',
//   encryptionKey: 'some_secret_key',
// });

// export const mmkvStorage = {
//   setItem: (key: string, value: string) => {
//     storage.set(key, value);
//   },
//   getItem: (key: string) => {
//     const value = storage.getString(key);
//     return value ?? null;
//   },
//   removeItem: (key: string) => {
//     storage.remove(key);
//   },
// };

import { Storage } from 'redux-persist';
import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV();

export const reduxStorage: Storage = {
  setItem: (key, value) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: key => {
    const value = storage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: key => {
    storage.remove(key);
    return Promise.resolve();
  },
};
