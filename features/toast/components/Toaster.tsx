import { Text } from '@/components/ui/Text';
import { useToastStore } from '@/features/toast/toast.store';
import { useEffect } from 'react';
import { View } from 'react-native';

const TOAST_DURATION_MS = 5000;

export function Toaster() {
  const message = useToastStore((state) => state.message);
  const hideToast = useToastStore((state) => state.hideToast);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(hideToast, TOAST_DURATION_MS);

    return () => clearTimeout(timer);
  }, [message, hideToast]);

  if (!message) return null;

  return (
    <View className="pointer-events-none absolute bottom-10 left-0 right-0 z-50 items-center px-6">
      <View className="max-w-md rounded-lg bg-blue-950 px-4 py-3" testID="toast">
        <Text className="text-center text-sm text-white">{message}</Text>
      </View>
    </View>
  );
}
