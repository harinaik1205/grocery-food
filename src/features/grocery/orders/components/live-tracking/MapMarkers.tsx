import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LatLng, Marker } from 'react-native-maps';
import Lucide from '@react-native-vector-icons/lucide';

// Swap these for your GROCERY_COLOR_THEM values
const COLORS = {
  pickup: '#1B8A5A',
  delivery: '#E53935',
  rider: '#1A73E8',
  white: '#FFFFFF',
  eta: '#111111',
};

const ICON_SIZE = 18;

/**
 * Markers are rendered to a bitmap. Keeping tracksViewChanges on forever is
 * a big performance drain, but turning it off too early gives a blank marker.
 * So: track briefly after mount (and whenever refreshKey changes), then stop.
 */
const useTracksViewChanges = (refreshKey?: string | number) => {
  const [tracks, setTracks] = useState(true);

  useEffect(() => {
    setTracks(true);
    const id = setTimeout(() => setTracks(false), 500);
    return () => clearTimeout(id);
  }, [refreshKey]);

  return tracks;
};

type MarkerProps = { coordinate: LatLng };

/** Branch / store: round badge, anchored at its center */
export const PickupMarker = ({ coordinate }: MarkerProps) => {
  const tracks = useTracksViewChanges();

  return (
    <Marker
      coordinate={coordinate}
      anchor={{ x: 0.5, y: 0.5 }}
      tracksViewChanges={tracks}
      zIndex={1}
    >
      <View style={[styles.badge, { backgroundColor: COLORS.pickup }]}>
        <Lucide name="store" size={ICON_SIZE} color={COLORS.white} />
      </View>
    </Marker>
  );
};

/** Delivery address: pin with a tail and an optional ETA bubble above it */
export const DeliveryMarker = ({
  coordinate,
  etaLabel,
}: MarkerProps & { etaLabel?: string | null }) => {
  // re-snapshot when the ETA text changes
  const tracks = useTracksViewChanges(etaLabel ?? '');

  return (
    <Marker
      coordinate={coordinate}
      anchor={{ x: 0.5, y: 1 }} // the tip of the tail sits on the coordinate
      tracksViewChanges={tracks}
      zIndex={2}
    >
      <View style={styles.pinWrap}>
        {!!etaLabel && (
          <View style={styles.etaBubble}>
            <Text style={styles.etaText}>{etaLabel}</Text>
          </View>
        )}
        <View style={[styles.badge, { backgroundColor: COLORS.delivery }]}>
          <Lucide name="house" size={ICON_SIZE} color={COLORS.white} />
        </View>
        <View style={[styles.tail, { borderTopColor: COLORS.delivery }]} />
      </View>
    </Marker>
  );
};

/** Delivery partner (use once you have a live rider location) */
export const RiderMarker = ({ coordinate }: MarkerProps) => {
  const tracks = useTracksViewChanges();

  return (
    <Marker
      coordinate={coordinate}
      anchor={{ x: 0.5, y: 0.5 }}
      tracksViewChanges={tracks}
      zIndex={3}
    >
      <View style={[styles.badge, { backgroundColor: COLORS.rider }]}>
        <Lucide name="bike" size={ICON_SIZE} color={COLORS.white} />
      </View>
    </Marker>
  );
};

const styles = StyleSheet.create({
  badge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinWrap: {
    alignItems: 'center',
  },
  // CSS triangle under the badge
  tail: {
    width: 0,
    height: 0,
    marginTop: -2,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  etaBubble: {
    minWidth: 56,
    alignItems: 'center',
    backgroundColor: COLORS.eta,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  etaText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
