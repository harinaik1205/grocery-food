import { StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { GROCERY_COLOR_THEM } from '../../../../../shared/utils/theme';

type Piece = {
  /** Final position of the piece's centre, measured from the badge centre. */
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  rotation?: number;
};

const { white, leaf, brandLight } = GROCERY_COLOR_THEM;

// Positions taken from the Figma frame.
const PIECES: Piece[] = [
  // Dots
  { x: -151, y: -20, width: 8, height: 8, color: brandLight },
  { x: -92, y: -25, width: 6, height: 6, color: leaf },
  { x: -55, y: 29, width: 5, height: 5, color: white },
  { x: 54, y: 29, width: 5, height: 5, color: white },
  { x: 80, y: -23, width: 6, height: 6, color: leaf },
  { x: 145, y: -22, width: 8, height: 8, color: brandLight },
  // Strips
  { x: -164, y: 50, width: 4, height: 10, color: leaf, rotation: -50 },
  { x: -120, y: 12, width: 4, height: 12, color: white, rotation: -35 },
  { x: -63, y: -4, width: 10, height: 4, color: brandLight, rotation: 25 },
  { x: 54, y: -6, width: 10, height: 4, color: brandLight, rotation: -20 },
  { x: 108, y: 12, width: 4, height: 12, color: white, rotation: 30 },
  { x: 156, y: 57, width: 4, height: 10, color: leaf, rotation: 50 },
];

const BURST_DELAY_MS = 200;
const BURST_SPRING = { mass: 1, damping: 12, stiffness: 100 };

type ConfettiPieceProps = {
  piece: Piece;
  progress: SharedValue<number>;
};

const ConfettiPiece = ({ piece, progress }: ConfettiPieceProps) => {
  const { x, y, width, height, color, rotation = 0 } = piece;
  const isDot = width === height;

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [
      { translateX: x * progress.value },
      { translateY: y * progress.value },
      { rotate: `${rotation * progress.value}deg` },
    ],
  }));

  return (
    <Animated.View
      style={[
        styles.piece,
        {
          width,
          height,
          backgroundColor: color,
          borderRadius: isDot ? width / 2 : 1,
        },
        animatedStyle,
      ]}
    />
  );
};

/**
 * Pieces start at the centre of the parent and spring out to their positions.
 * The parent must centre its children.
 */
const Confetti = () => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(BURST_DELAY_MS, withSpring(1, BURST_SPRING));
  }, [progress]);

  return PIECES.map(piece => (
    <ConfettiPiece
      key={`${piece.x}:${piece.y}`}
      piece={piece}
      progress={progress}
    />
  ));
};

export default Confetti;

const styles = StyleSheet.create({
  piece: {
    position: 'absolute',
  },
});
