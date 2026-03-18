import { toalhaMeninos } from "@/data/toalhaMeninos"
import ToalhaCard from "@/components/ToalhaCard"
import styles from "./page.module.css"

export default function Meninos() {

    const meninos = toalhaMeninos.filter(
        (t) => t.categoria === "meninos"
    )

    return (

        <main className={styles.container}>

            <h1 className={styles.titulo}>
                Toalhas para Meninos
            </h1>

            <div className={styles.grid}>

                {meninos.map((toalhaMeninos) => (
                    <ToalhaCard
                        key={toalhaMeninos.id}
                        id={toalhaMeninos.id}
                        nome={toalhaMeninos.nome}
                        imagem={toalhaMeninos.imagem}
                        categoria={toalhaMeninos.categoria}
                    />
                ))}

            </div>

        </main>

    )
}