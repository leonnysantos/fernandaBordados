import Link from "next/link"
import styles from "./page.module.css"
import Image from "next/image"
import bg from "@/public/toalhas/bg.png"
export default function Home() {

  return (

    <main className={styles.container}>

      <Image
        src={bg}
        alt="bg"
        width={250}
        height={150}
      />

      <div className={styles.botoes}>
        <Link
          href="/catalogo/meninas"
          className={styles.botao}
        >
          Catálogo Meninas
        </Link>
      </div>

      <div className={styles.botoes}>
        <Link
          href="/catalogo/meninos"
          className={styles.botao}
        >
          Catálogo Meninos
        </Link>
      </div>

    </main >
  )
}