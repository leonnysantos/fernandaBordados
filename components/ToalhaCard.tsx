import Link from "next/link"
import Image from "next/image"
import styles from "./ToalhaCard.module.css"

type Props = {
    id: number
    nome: string
    imagem: string
    categoria: "meninas" | "meninos"
}

export default function ToalhaCard({ id, nome, imagem, categoria }: Props) {
    return (

        <Link href={`/catalogo/${categoria}/${id}`}>

            <div className={styles.card}>

                <Image
                    className={styles.imagem}
                    src={imagem}
                    alt={nome}
                    width={300}
                    height={300}
                />

                <h3 className={styles.nome}>
                    {nome}
                </h3>

            </div>

        </Link>

    )
}