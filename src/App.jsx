import GradeStats from './components/GradeStats'
import ProductsFilter from './components/ProducstFilter'

const dummyProducts = [
  { id: 1, name: 'Laptop', category: 'elettronica', price: 999 },
  { id: 2, name: 'Scarpe', category: 'abbigliamento', price: 59 },
  { id: 3, name: 'Smartphone', category: 'elettronica', price: 699 },
  { id: 4, name: 'Giacca', category: 'abbigliamento', price: 120 },
  { id: 5, name: 'Cuffie', category: 'elettronica', price: 149 },
]

function App() {
  return (
    <>
      <div className='container lg:grid grid-cols-2 gap-6'>
        <div className='p-6'>
          <h2 className='text-4xl mb-4'>Esercizio 1 - Statistiche di voto</h2>
          <p>
            <strong>Obiettivo: </strong>
            Dato uno stato con una lista di voti, derivare tutte le statistiche
            senza creare stati aggiuntivi.
          </p>
          <p className='my-2'>
            Hai uno stato di partenza <code>const [grades, setGrades]</code>
          </p>
          <p>Calcola esclusivamente come derived state:</p>
          <ul className='list-disc pl-5'>
            <li>la media dei voti</li>
            <li>il voto più alto e quello più basso</li>
            <li>il numero di sufficienze e il numero di insufficienze</li>
            <li>
              usa ii componente <code>Input</code> per inserire un nuovo voto e
              un pulsante e <code>Button</code> con testo "Aggiungi" "Aggiungi"
              (li trovi in
              <code>components/</code>)
            </li>
            <li>
              Al click sul pulsante le statistiche si devono aggiornate
              automaticamente
            </li>
            <li>
              Se l'input non contiene valori, il pulsante dev'essere{' '}
              <code>disabled</code>
            </li>
          </ul>
        </div>
        <GradeStats />
      </div>
      <div className='bg-gray-200 py-10 my-6 border-y-4 border-green-200'>
        <div className='container lg:grid grid-cols-2 gap-6'>
          <div className='p-6'>
            <h2 className='text-4xl mb-4'>Esercizio 2 - Filtro prodotti</h2>
            <p>
              <strong>Obiettivo: </strong>
              Una lista di prodotti con filtri attivi. I prodotti filtrati e il
              conteggio devono essere derived state, non stati separati.
            </p>
            <p className='my-2'>Hai due stati di partenza:</p>
            <ul className='list-disc pl-5 mb-2'>
              <li>
                <code>const [category, setCategory]</code>
              </li>
              <li>
                <code>const [priceMax, setPriceMax]</code>
              </li>
            </ul>
            <p>Calcola esclusivamente come derived state:</p>
            <ul className='list-disc pl-5'>
              <li>
                <code>filteredProducts</code> → prodotti filtrati per categoria
                e prezzo massimo
              </li>
              <li>
                <code>resultsCount</code> → numero di prodotti trovati
              </li>
              <li>
                <code>totalResultsPrice</code> → somma dei prezzi dei prodotti
                filtrati
              </li>
            </ul>
          </div>
          <ProductsFilter products={dummyProducts} />
        </div>
      </div>
    </>
  )
}

export default App
