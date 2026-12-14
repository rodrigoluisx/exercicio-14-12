import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Exercício 2' }} />
            <Stack.Screen name="mensagem" options={{ title: 'a) Mensagem' }} />
            <Stack.Screen name="frutas" options={{ title: 'b) Frutas' }} />
            <Stack.Screen name="produtos" options={{ title: 'c) Produtos' }} />
            <Stack.Screen name="confirmacao" options={{ title: 'Confirmação' }} />
        </Stack>
    )
}
