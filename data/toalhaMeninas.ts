import { Toalha } from "@/types/toalhas";

export const toalhaMeninas: Toalha[] = [];

for (let i = 1; i <= 116; i++) {
    toalhaMeninas.push({
        id: i,
        nome: `Modelo ${i}`,
        imagem: `/toalhas/meninas/modelo (${i}).jpg`,
        categoria: "meninas"
    });
}