import { appAxios } from '../shared/services/apiInterceptors';

export const registerDeviceForPushNotifications = async (fid: string) => {
  try {
    const data = await appAxios.post('/register-device', {
      fid,
    });
    console.log('Device registered for push notifications:', data);
    return data;
  } catch (error) {
    console.error('Error registering device for push notifications:', error);
  }
};

import {
  getMessaging,
  onRegistered,
  register,
} from '@react-native-firebase/messaging';

async function registerDevice() {
  const messaging = getMessaging();

  const unsubscribe = onRegistered(messaging, async installationId => {
    console.log('Registered with FID:', installationId);
    await registerDeviceForPushNotifications(installationId);
  });

  await register(messaging);

  // Call unsubscribe() when the listener is no longer needed, for example in an effect cleanup.
  return unsubscribe;
}
