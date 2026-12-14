import { useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text } from "react-native";

type Produto = {
    id: number,
    nome: string,
    preco: number
};

const PRODUTOS: Produto[] = [
    { id: 1, nome: 'Notebook', preco: 3499.9 },
    { id: 2, nome: 'Mouse', preco: 59.9 },
    { id: 3, nome: 'Teclado', preco: 129.9 },
    { id: 4, nome: 'Monitor', preco: 899 },
    { id: 5, nome: 'Headset', preco: 199.5 }
];

export default function Produtos() {
    const router = useRouter();

    return (
        <FlatList
            data={PRODUTOS}
            keyExtractor={produto => produto.id.toString()}
            renderItem={({ item }) => (
                <Pressable
                    style={styles.item}
                    onPress={() => router.navigate({
                        pathname: '/confirmacao',
                        // parâmetros de rota são sempre texto
                        params: {
                            id: item.id.toString(),
                            nome: item.nome,
                            preco: item.preco.toString()
                        }
                    })}>
                    <Text style={styles.nome}>{item.nome}</Text>
                    <Text>R$ {item.preco.toFixed(2).replace('.', ',')}</Text>
                </Pressable>
            )} />
    )
}

const styles = StyleSheet.create({
    item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#cbd5e1' },
    nome: { fontSize: 18, fontWeight: 'bold' }
});
