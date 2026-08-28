import { Text } from '@/components/ui/Text';
import { View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text variant="h3">Esta pantalla no existe</Text>
    </View>
  );
}
