import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";
import { findUserByCredentials } from "@/features/auth/auth.service";
import { useAuthStore } from "@/features/auth/auth.store";
import { showToast } from "@/features/toast/toast.store";
import type { User } from "@/features/users/user.interface";
import { getUsers } from "@/features/users/users.service";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface LoginFormValues {
  username: string;
  password: string;
}

export function LoginForm() {
  const signIn = useAuthStore((state) => state.signIn);
  const [users, setUsers] = useState<User[]>([]);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: { username: "", password: "" },
  });

  useEffect(() => {
    const loadUsers = async () => {
      const loadedUsers = await getUsers();

      if (!loadedUsers) return;

      console.log("👤 [login-form.tsx] usuarios del endpoint: ", loadedUsers);
      setUsers(loadedUsers);
    };

    loadUsers();
  }, []);

  const onSubmit = async (values: LoginFormValues) => {
    const user = findUserByCredentials(
      users,
      values.username.trim(),
      values.password.trim(),
    );

    if (!user) {
      showToast("usuario o clave incorrectos");

      return;
    }

    await signIn(user.username);
  };

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background px-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Iniciar sesión</CardTitle>
          <CardDescription>
            Usa un username y password del listado de usuarios
          </CardDescription>
        </CardHeader>

        <CardContent className="gap-4">
          <View className="gap-2">
            <Label nativeID="username">Usuario</Label>
            <Controller
              control={control}
              name="username"
              rules={{ required: "El usuario es obligatorio" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  aria-labelledby="username"
                  testID="username-input"
                  autoCapitalize="none"
                  autoCorrect={false}
                  placeholder="bigsnake270"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.username ? (
              <Text
                className="text-sm text-destructive"
                testID="username-error"
              >
                {errors.username.message}
              </Text>
            ) : null}
          </View>

          <View className="gap-2">
            <Label nativeID="password">Clave</Label>
            <Controller
              control={control}
              name="password"
              rules={{ required: "La clave es obligatoria" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  aria-labelledby="password"
                  testID="password-input"
                  autoCapitalize="none"
                  autoCorrect={false}
                  secureTextEntry
                  placeholder="lonely"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.password ? (
              <Text
                className="text-sm text-destructive"
                testID="password-error"
              >
                {errors.password.message}
              </Text>
            ) : null}
          </View>

          <Button
            testID="login-button"
            disabled={isSubmitting}
            onPress={handleSubmit(onSubmit)}
          >
            <Text>Entrar</Text>
          </Button>
        </CardContent>
      </Card>
    </SafeAreaView>
  );
}
