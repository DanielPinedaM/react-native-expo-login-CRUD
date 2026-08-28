import { useLoaderStore } from "@/features/loader/loader.store";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const ROTATION_DURATION_MS = 900;
const FULL_TURN_DEGREES = 360;

export function FixedLoader() {
  const isLoading = useLoaderStore((state) => state.isLoading);
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (!isLoading) {
      cancelAnimation(rotation);
      rotation.value = 0;

      return;
    }

    rotation.value = withRepeat(
      withTiming(FULL_TURN_DEGREES, {
        duration: ROTATION_DURATION_MS,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, [isLoading, rotation]);

  const rotationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  if (!isLoading) return null;

  return (
    <View
      testID="fixed-loader"
      className="absolute bottom-0 left-0 right-0 top-0 z-50 items-center justify-center bg-blue-950/30 cursor-wait"
    >
      <View className="rounded-2xl bg-card p-5">
        <Animated.View style={rotationStyle}>
          <Ionicons name="reload" size={40} color="#1767b1" />
        </Animated.View>
      </View>
    </View>
  );
}
