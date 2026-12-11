import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  BackHandler,
  Easing,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';

interface AnimatedOverlayProps {
  visible: boolean;
  onRequestClose: () => void;
  position: 'bottom' | 'center';
  // Receives a 0 -> 1 animation value so the content can animate in sync with the scrim
  children: (progress: Animated.Value) => React.ReactNode;
}

// Keeps the overlay mounted until the close animation finishes.
const useOverlayAnimation = (visible: boolean) => {
  const progress = useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.timing(progress, {
        toValue: 1,
        duration: 250,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(progress, {
        toValue: 0,
        duration: 200,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          setMounted(false);
        }
      });
    }
  }, [visible, progress]);

  return { mounted, progress };
};

const AnimatedOverlay = ({
  visible,
  onRequestClose,
  position,
  children,
}: AnimatedOverlayProps) => {
  const { mounted, progress } = useOverlayAnimation(visible);

  // Android hardware back closes the overlay instead of leaving the screen
  useEffect(() => {
    if (!visible) {
      return;
    }
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onRequestClose();
        return true;
      },
    );
    return () => subscription.remove();
  }, [visible, onRequestClose]);

  if (!mounted) {
    return null;
  }

  return (
    <View
      style={[
        styles.root,
        position === 'bottom' ? styles.bottom : styles.center,
      ]}
      accessibilityViewIsModal
    >
      <Animated.View style={[styles.scrim, { opacity: progress }]}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onRequestClose}
          accessibilityRole="button"
          accessibilityLabel="Dismiss"
        />
      </Animated.View>
      {children(progress)}
    </View>
  );
};

export default AnimatedOverlay;

const styles = StyleSheet.create({
  // zIndex + elevation keep the overlay above the bottom bar's Android elevation
  root: {
    ...StyleSheet.absoluteFill,
    zIndex: 100,
    elevation: 24,
  },
  bottom: {
    justifyContent: 'flex-end',
  },
  center: {
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  // ink at 50% opacity (8-digit hex)
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: `${GROCERY_COLOR_THEM.ink}80`,
  },
});
