import {
  getCrashlytics,
  log,
  recordError,
  setAttributes,
  setUserId,
} from '@react-native-firebase/crashlytics';

const crashlytics = getCrashlytics();

export async function identifyUser(userId: string, user: Record<string, any>) {
  await setUserId(crashlytics, userId);
  await setAttributes(crashlytics, user);
}

export const reportError = (error: Error, jsErrorName?: string) => {
  recordError(crashlytics, error, jsErrorName);
};

export const logError = (context: string) => {
  log(crashlytics, context);
};
