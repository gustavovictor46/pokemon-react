import styles from './Card.module.css'

function Card({nome="Não Encontrado", foto="", tipo="Indefinido"}) {
  return (
    <>
       <div className={styles.card}>
          <img className={styles["card-image"]} src={foto}></img>
          <h2 className={styles["card-name"]}>{nome} </h2>
          <p className={styles["card-text"]}>{tipo} </p>
      </div>
    </>
  );
}

export default Card
