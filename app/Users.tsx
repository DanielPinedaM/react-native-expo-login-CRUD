import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useAuthStore } from "@/features/auth/auth.store";
import { PicturePicker } from "@/features/gallery/components/PicturePicker";
import { useLoaderStore } from "@/features/loader/loader.store";
import { UserFormDialog } from "@/features/users/components/UserFormDialog";
import { UserListItem } from "@/features/users/components/UserListItem";
import { UsersPagination } from "@/features/users/components/UsersPagination";
import { applyFormValues, buildUser } from "@/features/users/user.factory";
import type { User, UserFormValues } from "@/features/users/user.interface";
import {
  readUsersCache,
  saveUsersCache,
} from "@/features/users/users-cache.storage";
import { getUsers } from "@/features/users/users.service";
import { useUsersStore } from "@/features/users/users.store";
import { useCallback, useEffect, useState } from "react";
import { FlatList, View, type ListRenderItemInfo } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const keyExtractor = (user: User) => user.sha256;

const ItemSeparator = () => <View className="h-3" />;

const ListEmpty = () => {
  const isLoading = useLoaderStore((state) => state.isLoading);

  if (isLoading) return null;

  return (
    <Text
      className="py-10 text-center text-muted-foreground"
      testID="empty-users-message"
    >
      No hay usuarios para mostrar
    </Text>
  );
};

export default function UsersScreen() {
  const users = useUsersStore((state) => state.users);
  const setUsers = useUsersStore((state) => state.setUsers);
  const signOut = useAuthStore((state) => state.signOut);

  const [page, setPage] = useState(1);
  const [isFromCache, setIsFromCache] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      const loadedUsers = await getUsers();

      if (loadedUsers) {
        console.log(
          `👥 [Users.tsx] usuarios listados de la página ${page}: `,
          loadedUsers,
        );
        setUsers(loadedUsers);
        setIsFromCache(false);
        await saveUsersCache(loadedUsers);

        return;
      }

      const cachedUsers = await readUsersCache();

      console.log(
        `👥 [Users.tsx] usuarios en caché de la página ${page}: `,
        cachedUsers,
      );
      setUsers(cachedUsers ?? []);
      setIsFromCache(true);
    };

    loadUsers();
  }, [page, setUsers]);

  const createUser = useCallback(
    (values: UserFormValues) => setUsers([buildUser(values), ...users]),
    [users, setUsers],
  );

  const updateUser = useCallback(
    (sha256: string, values: UserFormValues) =>
      setUsers(
        users.map((user) =>
          user.sha256 === sha256 ? applyFormValues(user, values) : user,
        ),
      ),
    [users, setUsers],
  );

  const deleteUser = useCallback(
    (user: User) =>
      setUsers(users.filter((item) => item.sha256 !== user.sha256)),
    [users, setUsers],
  );

  const openCreateDialog = useCallback(() => {
    setEditingUser(null);
    setIsDialogOpen(true);
  }, []);

  const openEditDialog = useCallback((user: User) => {
    setEditingUser(user);
    setIsDialogOpen(true);
  }, []);

  const submitUserForm = useCallback(
    (values: UserFormValues) => {
      if (!editingUser) {
        createUser(values);

        return;
      }

      updateUser(editingUser.sha256, values);
    },
    [editingUser, createUser, updateUser],
  );

  const goToPreviousPage = useCallback(
    () => setPage((current) => Math.max(1, current - 1)),
    [],
  );

  const goToNextPage = useCallback(() => setPage((current) => current + 1), []);

  const handleSignOut = useCallback(() => {
    signOut();
  }, [signOut]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<User>) => (
      <UserListItem user={item} onEdit={openEditDialog} onDelete={deleteUser} />
    ),
    [openEditDialog, deleteUser],
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="gap-3 px-4 py-3">
        <View className="flex-row items-center justify-between">
          <Text variant="h3">Usuarios</Text>

          <View className="flex-row gap-2">
            <Button
              size="sm"
              testID="create-user-button"
              onPress={openCreateDialog}
            >
              <Text>Nuevo</Text>
            </Button>
            <Button
              size="sm"
              variant="outline"
              testID="sign-out-button"
              onPress={handleSignOut}
            >
              <Text>Cerrar sesión</Text>
            </Button>
          </View>
        </View>

        {isFromCache ? (
          <View
            className="rounded-lg bg-secondary px-3 py-2"
            testID="cache-banner"
          >
            <Text className="text-sm text-secondary-foreground">
              Sin conexión: estás viendo datos en caché
            </Text>
          </View>
        ) : null}

        <PicturePicker />
      </View>

      <FlatList
        testID="users-list"
        className="flex-1"
        contentContainerClassName="px-4 pb-4"
        data={users}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={ListEmpty}
        initialNumToRender={10}
        windowSize={5}
        removeClippedSubviews
      />

      <UsersPagination
        page={page}
        onPreviousPage={goToPreviousPage}
        onNextPage={goToNextPage}
      />

      <UserFormDialog
        isOpen={isDialogOpen}
        user={editingUser}
        onOpenChange={setIsDialogOpen}
        onSubmitForm={submitUserForm}
      />
    </SafeAreaView>
  );
}
