import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="edit-info" />
      <Stack.Screen name="invite" />
    </Stack>
  );
}