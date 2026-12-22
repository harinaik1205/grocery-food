import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { FC, useEffect, useRef, useState } from 'react';
import { GROCERY_COLOR_THEM } from '../../../../shared/utils/theme';
import Ionicons from '@react-native-vector-icons/ionicons';
import CustomInput from '../../../../shared/components/CustomInput';
import {
  getPlaceDetails,
  getPlacesAutoComplete,
} from '../../services/mapServices';
import useDebounce from '../../../../shared/hooks/useDebounce';
import { Region } from 'react-native-maps';
import { STREET_LEVEL_DELTA } from '../../screens/SelectLocation';
import { Coordinates } from '../../../../shared/types';

interface PlacesModalProps {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  setInitialRegion: React.Dispatch<React.SetStateAction<Region | null>>;
  handleRegioChange: (coordinates: Coordinates) => void;
  moveToCoordinate: (target: Coordinates) => void;
}

const PlacesModal: FC<PlacesModalProps> = ({
  showModal,
  setShowModal,
  setInitialRegion,
  handleRegioChange,
  moveToCoordinate,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const debouncedQuery = useDebounce(query.trim());

  const stats = useRef({ keystrokes: 0, calls: 0 });

  const handleChange = (text: string) => {
    stats.current.keystrokes++;
    setQuery(text);
  };

  useEffect(() => {
    if (!debouncedQuery) {
      setSuggestions([]);
      return;
    }
    const fetchPlaceSuggetions = async () => {
      try {
        stats.current.calls++;
        console.log(stats.current);
        const data = await getPlacesAutoComplete(debouncedQuery);
        console.log(data);
        setSuggestions(data?.suggestions);
      } catch (error) {
        console.log(error);
      }
    };
    fetchPlaceSuggetions();
  }, [debouncedQuery]);
  console.log();

  const handlePress = async (placeId: string, placeName?: string) => {
    try {
      if (placeName) {
        setQuery(placeName);
      }
      const data = await getPlaceDetails(placeId);
      setInitialRegion({
        ...data,
        latitudeDelta: STREET_LEVEL_DELTA,
        longitudeDelta: STREET_LEVEL_DELTA,
      });
      //   handleRegioChange(data);
      setQuery('');
      setShowModal(false);
      moveToCoordinate(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal visible={showModal} animationType="slide" style={styles.modal}>
      <Pressable style={styles.overlay} onPress={() => setShowModal(false)} />

      <View style={styles.modalContent}>
        <View style={styles.modalContentTopContainer}>
          <View style={[styles.flexRowBetween, { paddingBottom: 10 }]}>
            <Text>Select Address</Text>
            <Pressable hitSlop={30} onPress={() => setShowModal(false)}>
              <Ionicons name="close-outline" size={20} />
            </Pressable>
          </View>

          <CustomInput
            left={<Ionicons name="search" size={20} />}
            placeholder={'Search for apartment, street name...'}
            value={query}
            onChangeText={handleChange}
          />
        </View>
        <ScrollView
          style={styles.modalBottomContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            gap: 10,
          }}
        >
          {suggestions &&
            suggestions?.map((item, index) => (
              <TouchableOpacity
                key={item?.placePrediction?.placeId}
                onPress={() =>
                  handlePress(
                    item?.placePrediction?.placeId,
                    item?.placePrediction?.text?.text,
                  )
                }
                style={[styles.flexRowGap, styles.addressCard]}
              >
                <View style={styles.addressCardIcon}>
                  <Ionicons name="location-outline" size={20} />
                </View>
                <View
                  style={{
                    width: '85%',
                  }}
                >
                  <Text numberOfLines={3}>
                    {item?.placePrediction?.text?.text}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
        </ScrollView>
      </View>
    </Modal>
  );
};

export default PlacesModal;

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: '#00000000',
  },
  overlay: {
    height: '20%',
    backgroundColor: '#00000000',
  },
  modalContent: {
    height: '80%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  modalContentTopContainer: {
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: GROCERY_COLOR_THEM.border,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  modalBottomContainer: {
    flex: 1,
    backgroundColor: '#f5f6fb',
    padding: 10,
  },
  flexRowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexRowGap: {
    flexDirection: 'row',
    // alignItems: 'center',
    gap: 10,
  },
  addressCard: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: GROCERY_COLOR_THEM.border,
    backgroundColor: '#FFF',
  },
  addressCardIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: GROCERY_COLOR_THEM.border,
    backgroundColor: GROCERY_COLOR_THEM.brandTint,
  },
});
