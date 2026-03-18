import { toalhaMeninas } from "@/data/toalhaMeninas"
import ToalhaCard from "@/components/ToalhaCard"
import styles from "./page.module.css"

export default function Meninas() {

    const meninas = toalhaMeninas.filter(
        (t) => t.categoria === "meninas"
    )

    return (

        <main className={styles.container}>

            <h1 className={styles.titulo}>
                Toalhas para Meninas
            </h1>

            <div className={styles.grid}>

                {meninas.map((toalhaMeninas) => (
                    <ToalhaCard
                        key={toalhaMeninas.id}
                        id={toalhaMeninas.id}
                        nome={toalhaMeninas.nome}
                        imagem={toalhaMeninas.imagem}
                        categoria={toalhaMeninas.categoria}
                    />
                ))}

            </div>

        </main>

    )
}