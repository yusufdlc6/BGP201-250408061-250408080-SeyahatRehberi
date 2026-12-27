import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { PLACE_IMAGES } from '../constants/images';
import { FONT_SIZE } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';

interface PlacePhotoProps {
  /** Şehir veya yer kimliği */
  imageId: string;
  style?: StyleProp<ViewStyle>;
}

// Wikimedia sunucuları uygulamanın kendini tanıtmasını ister
const IMAGE_HEADERS = { 'User-Agent': 'SeyahatRehberi/1.0 (Expo React Native)' };

/** Yer fotoğrafı; internet yoksa veya fotoğraf bulunamazsa ikon gösterir */
export default function PlacePhoto({ imageId, style }: PlacePhotoProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  const [failedUri, setFailedUri] = useState<string>();
  const uri = PLACE_IMAGES[imageId]?.uri;
  // Aynı nesne kullanılır; yoksa her çizimde görsel yeniden yüklenir
  const source = useMemo(() => ({ uri, headers: IMAGE_HEADERS }), [uri]);
  return (
    <View style={[styles.box, style]}>
      {uri && failedUri !== uri ? (
        <Image
          key={imageId}
          recyclingKey={imageId}
          source={source}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="center"
          cachePolicy="memory-disk"
          onError={() => setFailedUri(uri)}
        />
      ) : (
        <MaterialCommunityIcons name="image-outline" size={FONT_SIZE.xxl} color={colors.muted} />
      )}
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  box: {
    position: 'relative',
    flexShrink: 0,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
  },
}));
