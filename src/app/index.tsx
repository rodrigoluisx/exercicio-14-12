import { useRouter } from "expo-router";
import { Button, View } from "react-native";

export default function Index() {
    const router = useRouter();

    return (
        <View style={{ padding: 16, gap: 12 }}>
            <Button title="a) Mensagem" onPress={() => router.navigate('/mensagem')} />
            <Button title="b) Frutas" onPress={() => router.navigate('/frutas')} />
            <Button title="c) Produtos" onPress={() => router.navigate('/produtos')} />
        </View>
    )
}
