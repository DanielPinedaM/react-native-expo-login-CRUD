import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { useLoaderStore } from '@/features/loader/loader.store';
import { View } from 'react-native';

interface UsersPaginationProps {
  page: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

export function UsersPagination({ page, onPreviousPage, onNextPage }: UsersPaginationProps) {
  const isLoading = useLoaderStore((state) => state.isLoading);

  return (
    <View className="flex-row items-center justify-between border-t border-border bg-card px-4 py-3">
      <Button
        variant="outline"
        size="sm"
        testID="previous-page-button"
        disabled={isLoading || page === 1}
        onPress={onPreviousPage}>
        <Text>Anterior</Text>
      </Button>

      <Text className="text-sm text-muted-foreground" testID="page-indicator">
        {`Página ${page}`}
      </Text>

      <Button
        variant="outline"
        size="sm"
        testID="next-page-button"
        disabled={isLoading}
        onPress={onNextPage}>
        <Text>Siguiente</Text>
      </Button>
    </View>
  );
}
