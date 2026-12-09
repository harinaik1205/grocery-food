import { useCallback } from 'react';
import { Platform } from 'react-native';
import {
  check,
  PERMISSIONS,
  PermissionStatus,
  request,
  Permission,
} from 'react-native-permissions';

type PermissionType = 'location' | 'notifications';

const usePermissions = () => {
  const requestPermission = useCallback(
    async (permission: Permission): Promise<PermissionStatus> => {
      const status = await request(permission);
      return status;
    },
    [],
  );

  const requestLocation = useCallback(async (): Promise<PermissionStatus> => {
    const status = await requestPermission(
      Platform.select({
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
        android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      }),
    );
    return status;
  }, [requestPermission]);

  const checkPermissions = useCallback(
    async (type: PermissionType = 'location'): Promise<PermissionStatus> => {
      if (type === 'notifications') {
      }

      const status = await check(
        Platform.select({
          ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
          android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        }),
      );

      return status;
    },
    [],
  );

  return {
    checkPermissions,
    requestLocation,
  };
};

export default usePermissions;
