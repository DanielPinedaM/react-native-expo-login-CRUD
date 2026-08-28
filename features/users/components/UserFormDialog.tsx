import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Text } from '@/components/ui/Text';
import type { User, UserFormValues } from '@/features/users/user.interface';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

interface UserFormDialogProps {
  isOpen: boolean;
  user: User | null;
  onOpenChange: (isOpen: boolean) => void;
  onSubmitForm: (values: UserFormValues) => void;
}

const EMPTY_FORM: UserFormValues = { first: '', last: '', username: '', email: '' };

export function UserFormDialog({ isOpen, user, onOpenChange, onSubmitForm }: UserFormDialogProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({ defaultValues: EMPTY_FORM });

  useEffect(() => {
    if (!isOpen) return;

    if (!user) {
      reset(EMPTY_FORM);

      return;
    }

    reset({
      first: user.name.first,
      last: user.name.last,
      username: user.username,
      email: user.email,
    });
  }, [isOpen, user, reset]);

  const onSubmit = (values: UserFormValues) => {
    onSubmitForm(values);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="gap-4">
        <DialogHeader>
          <DialogTitle>{user ? 'Editar usuario' : 'Crear usuario'}</DialogTitle>
        </DialogHeader>

        <View className="gap-2">
          <Label nativeID="first">Nombre</Label>
          <Controller
            control={control}
            name="first"
            rules={{ required: 'El nombre es obligatorio' }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                aria-labelledby="first"
                testID="first-input"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.first ? (
            <Text className="text-sm text-destructive">{errors.first.message}</Text>
          ) : null}
        </View>

        <View className="gap-2">
          <Label nativeID="last">Apellido</Label>
          <Controller
            control={control}
            name="last"
            rules={{ required: 'El apellido es obligatorio' }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                aria-labelledby="last"
                testID="last-input"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.last ? (
            <Text className="text-sm text-destructive">{errors.last.message}</Text>
          ) : null}
        </View>

        <View className="gap-2">
          <Label nativeID="form-username">Usuario</Label>
          <Controller
            control={control}
            name="username"
            rules={{ required: 'El usuario es obligatorio' }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                aria-labelledby="form-username"
                testID="form-username-input"
                autoCapitalize="none"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.username ? (
            <Text className="text-sm text-destructive">{errors.username.message}</Text>
          ) : null}
        </View>

        <View className="gap-2">
          <Label nativeID="email">Email</Label>
          <Controller
            control={control}
            name="email"
            rules={{ required: 'El email es obligatorio' }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                aria-labelledby="email"
                testID="email-input"
                autoCapitalize="none"
                keyboardType="email-address"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.email ? (
            <Text className="text-sm text-destructive">{errors.email.message}</Text>
          ) : null}
        </View>

        <DialogFooter>
          <Button testID="submit-user-button" onPress={handleSubmit(onSubmit)}>
            <Text>Guardar</Text>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
