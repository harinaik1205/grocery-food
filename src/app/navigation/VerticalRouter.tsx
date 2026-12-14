import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { verticalRegistry } from '../verticals/verticalRegistry';
import usePermissions from '../../shared/hooks/usePermissions';
import { getCurrentLocation } from '../../shared/services/locationServices';
import { setLocation } from '../../store/slices/addressSlice';
import { setShowPermissionModel } from '../../store/slices/permissionSlice';

const VerticalRouter = () => {
  const dispatch = useAppDispatch();
  const { checkPermissions, requestLocation } = usePermissions();

  useEffect(() => {
    const handleNavigation = async () => {
      const status = await checkPermissions('location');

      if (status !== 'blocked' && status !== 'granted') {
        const locationStatus = await requestLocation();

        if (locationStatus === 'granted') {
          try {
            const location = await getCurrentLocation();
            dispatch(setLocation(location as string));
          } catch (error) {
            console.log(error);
          }
        } else {
          if (locationStatus === 'blocked') {
            dispatch(setShowPermissionModel(true));
          }
        }
      } else {
        console.log('else', status);
        if (status === 'granted') {
          try {
            const location = await getCurrentLocation();
            dispatch(setLocation(location as string));
          } catch (error) {
            console.log(error);
          }
        } else {
          dispatch(setShowPermissionModel(true));
        }
      }
    };
    handleNavigation();
  }, []);

  const vertical = useAppSelector(state => state.app.currentVertical);
  const VerticalNavigation = verticalRegistry[vertical].navigation;
  return (
    <>
      <VerticalNavigation />
    </>
  );
};

export default VerticalRouter;
