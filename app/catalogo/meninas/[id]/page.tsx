import { toalhaMeninas } from "@/data/toalhaMeninas"
import Image from "next/image"
import styles from "./page.module.css"

export default async function Page({
    params,
}: {
    params: Promise<{ id: string }>
}) {

    const { id } = await params

    const toalha = toalhaMeninas.find(
        (t) => t.id === Number(id)
    )

    if (!toalha) {
        return <h1>Toalha não encontrada</h1>
    }

    return (
        <main className={styles.container}>

            <h1 className={styles.nome}>
                {toalha.nome}
            </h1>

            <Image
                className={styles.imagem}
                src={toalha.imagem}
                alt={toalha.nome}
                width={400}
                height={400}
            />

        </main>
    )
}