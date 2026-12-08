import { Pressable, StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';
import { COLORS, FONTS } from '../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';
import Lucide from '@react-native-vector-icons/lucide';
import Ionicons from '@react-native-vector-icons/ionicons';

interface CardProps {
  title: string;
  subTitle?: string;
  onPress?: () => void;
  icon: React.ReactNode;
  iconBGColor?: string;
}
const Card: FC<CardProps> = ({
  title,
  subTitle,
  onPress,
  icon,
  iconBGColor = '#FFE4DC',
}) => {
  return (
    <Pressable onPress={onPress} style={[styles.container, styles.flexRow]}>
      <View style={styles.flexRow}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: iconBGColor, borderRadius: 18 },
          ]}
        >
          {icon}
        </View>
        <View>
          <Text style={styles.title}>{title}</Text>
          {subTitle && <Text style={styles.subTitle}>{subTitle}</Text>}
        </View>
      </View>
      <View>
        <Lucide name="chevron-right" size={18} color={'#6B625C'} />
      </View>
    </Pressable>
  );
};

export default Card;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    height: 62,
    backgroundColor: '#fff',
    borderRadius: 16,
    justifyContent: 'space-between',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFE4DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: GROCERY_COLOR_THEM.ink,
  },
  subTitle: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: GROCERY_COLOR_THEM.muted,
  },
});
