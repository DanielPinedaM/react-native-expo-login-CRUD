import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Text } from '@/components/ui/Text';
import { showToast } from '@/features/toast/toast.store';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { View } from 'react-native';

export function PicturePicker() {
  const [imageUri, setImageUri] = useState<string | null>(null);

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      showToast('permiso de cámara denegado');

      return;
    }

    const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 });

    if (result.canceled) return;

    setImageUri(result.assets[0].uri);
  };

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      showToast('permiso de galería denegado');

      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (result.canceled) return;

    setImageUri(result.assets[0].uri);
  };

  return (
    <View className="flex-row items-center gap-3 rounded-xl border border-border bg-card p-3">
      {imageUri ? (
        <Image
          className="h-16 w-16 rounded-lg"
          source={imageUri}
          contentFit="cover"
          testID="picked-image"
        />
      ) : (
        <View className="h-16 w-16 items-center justify-center rounded-lg bg-muted" />
      )}

      <View className="flex-1 gap-2">
        {imageUri ? null : (
          <Text className="text-xs text-muted-foreground" testID="empty-image-message">
            no hay imagen agrega una nueva imagen
          </Text>
        )}

        <View className="flex-row gap-2">
          <Button size="sm" variant="secondary" testID="camera-button" onPress={takePhoto}>
            <Text>Cámara</Text>
          </Button>
          <Button size="sm" variant="secondary" testID="gallery-button" onPress={pickFromGallery}>
            <Text>Galería</Text>
          </Button>
        </View>
      </View>
    </View>
  );
}
