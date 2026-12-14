import { FlatList, Text } from "react-native";

type Fruta = {
    id: string,
    nome: string
};

const FRUTAS: Fruta[] = [
    { id: '1', nome: 'Maçã' },
    { id: '2', nome: 'Banana' },
    { id: '3', nome: 'Laranja' },
    { id: '4', nome: 'Uva' },
    { id: '5', nome: 'Morango' }
];

export default function Frutas() {
    return (
        <FlatList
            data={FRUTAS}
            keyExtractor={fruta => fruta.id}
            renderItem={({ item }) => (
                <Text style={{ fontSize: 18, padding: 16 }}>{item.nome}</Text>
            )} />
    )
}
