import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Text } from '@/components/ui/Text';
import type { User } from '@/features/users/user.interface';
import { memo, useCallback } from 'react';
import { View } from 'react-native';

interface UserListItemProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

function UserListItemComponent({ user, onEdit, onDelete }: UserListItemProps) {
  const handleEdit = useCallback(() => onEdit(user), [onEdit, user]);
  const handleDelete = useCallback(() => onDelete(user), [onDelete, user]);

  return (
    <View className="flex-row items-center gap-3 rounded-xl border border-border bg-card p-3">
      <Image
        className="h-14 w-14 rounded-full"
        source={user.picture.large}
        contentFit="cover"
        transition={150}
      />

      <View className="flex-1">
        <Text className="font-semibold capitalize" numberOfLines={1}>
          {`${user.name.first} ${user.name.last}`}
        </Text>
        <Text className="text-sm text-muted-foreground" numberOfLines={1}>
          {user.username}
        </Text>
        <Text className="text-xs text-muted-foreground" numberOfLines={1}>
          {user.email}
        </Text>
      </View>

      <View className="gap-2">
        <Button size="sm" variant="outline" testID={`edit-${user.username}`} onPress={handleEdit}>
          <Text>Editar</Text>
        </Button>
        <Button
          size="sm"
          variant="destructive"
          testID={`delete-${user.username}`}
          onPress={handleDelete}>
          <Text>Borrar</Text>
        </Button>
      </View>
    </View>
  );
}

export const UserListItem = memo(UserListItemComponent);
