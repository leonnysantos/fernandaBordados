import { Toalha } from "@/types/toalhas";

export const toalhaMeninos: Toalha[] = [];

for (let i = 1; i <= 116; i++) {
    toalhaMeninos.push({
        id: i,
        nome: `Modelo ${i}`,
        imagem: `/toalhas/meninos/modelo (${i}).jpg`,
        categoria: "meninos"
    });
}