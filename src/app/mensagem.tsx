import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function Mensagem() {
    const [visivel, setVisivel] = useState<boolean>(false);

    return (
        <View style={{ padding: 16, gap: 12 }}>
            <Button
                title={visivel ? 'Ocultar mensagem' : 'Mostrar mensagem'}
                onPress={() => setVisivel(!visivel)} />

            {visivel && <Text style={{ fontSize: 18 }}>Bem-vindo ao aplicativo!</Text>}
        </View>
    )
}
