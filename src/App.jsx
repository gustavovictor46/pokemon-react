import Card from './components/Card'
import fotoPikachu from '../src/assets/pika.webp'
import fotoCharmander from '../src/assets/charmander.jpg'
import fotoSquirtle from '../src/assets/squirtle.webp'
import fotoBulbasaur from '../src/assets/bulbasaur.webp'

function App() {

  const pokemons = [
    {
      id: 1,
      nome: "Pikachu",
      tipo: "Elétrico",
      foto: fotoPikachu
    },
    {
      id: 2,
      nome: "Charmander",
      tipo: "Fogo",
      foto: fotoCharmander
    },
    {
      id: 3,
      nome: "Squirtle",
      tipo: "Água",
      foto: fotoSquirtle
    },
    {
      id: 4,
      nome: "Bulbasaur",
      tipo: "Grama",
      foto: fotoBulbasaur
    },
  ]


  return (
    <>

        {pokemons.map((pokemon) => {
          return (
            <Card key={pokemon.id} foto={pokemon.foto} nome={pokemon.nome} tipo={pokemon.tipo}/>
          )
        }

        )}
    </>
  )

}

export default App