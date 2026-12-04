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
