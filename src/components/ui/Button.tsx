import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

type Props = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
};

export default function Button({ title, onPress, loading }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-blue-600 rounded-2xl py-4 items-center"
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text className="text-white font-bold text-base">{title}</Text>
      )}
    </TouchableOpacity>
  );
}
