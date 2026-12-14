import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Confirmacao() {
    const { id, nome, preco } = useLocalSearchParams<{ id: string, nome: string, preco: string }>();
    const router = useRouter();

    const precoNumero = Number.parseFloat(preco);

    return (
        <View style={{ padding: 16, gap: 12 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Confirmar produto?</Text>
            <Text>Código: {id}</Text>
            <Text>Nome: {nome}</Text>
            <Text>Preço: R$ {precoNumero.toFixed(2).replace('.', ',')}</Text>

            <Button title="Confirmar" onPress={() => router.navigate('/produtos')} />
            <Button title="Cancelar" color="#dc2626" onPress={() => router.navigate('/produtos')} />
        </View>
    )
}
