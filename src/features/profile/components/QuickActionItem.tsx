import { StyleSheet, Text, View } from 'react-native';
import React, { FC } from 'react';
import { FONTS } from '../../../shared/utils/constants';
import { GROCERY_COLOR_THEM } from '../../../shared/utils/theme';
import Lucide from '@react-native-vector-icons/lucide';

interface QuickActionItemProps {
  icon: React.ReactNode;
  title: string;
  subTittle?: string;
}

const QuickActionItem: FC<QuickActionItemProps> = ({
  icon,
  title,
  subTittle,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>{icon}</View>
      <Text style={styles.title}>{title}</Text>
      {subTittle && <Text style={styles.subTitlte}>{subTittle}</Text>}
    </View>
  );
};

export default QuickActionItem;

const styles = StyleSheet.create({
  container: {
    width: '32%',
    height: 112,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#E7DED6',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFE4DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 13,
    fontFamily: FONTS.extraBold,
    color: GROCERY_COLOR_THEM.ink,
  },
  subTitlte: {
    fontSize: 11,
    fontFamily: FONTS.regular,
    color: GROCERY_COLOR_THEM.muted,
  },
});
