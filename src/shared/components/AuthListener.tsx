import { ReactNode, useEffect, useState } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { logout, setUser } from '../../features/auth/store/authSlice';
import { resetAndNavigate } from '../utils/navigation';

function AuthListener({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getAuth(), firebaseUser => {
      console.log('on auth state changed');
      if (firebaseUser) {
        console.log('AuthListener: User is logged in', firebaseUser);
        dispatch(
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
            phoneNumber: firebaseUser.phoneNumber,
          }),
        );
      } else {
        // dispatch(logout());
        // resetAndNavigate('login');
      }
      setInitializing(false);
    });
    return unsubscribe;
  }, [dispatch]);

  if (initializing) return null;
  return <>{children}</>;
}

export default AuthListener;
