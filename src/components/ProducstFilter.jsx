import { useState } from 'react'

function filterProducts(items, category, priceMax) {
  const result = []
  for (let i = 0; i < items.length; i++) {
    const el = items[i]
    const categoryOk = category === 'tutti' || el.category === category
    const priceOk = el.price <= priceMax
    if (categoryOk && priceOk) {
      result.push(el)
    }
  }
  return result
}

// Versione con metodo array filter
/* function filterProducts(items, category, priceMax) {
  return items.filter(
    (el) =>
      (category === 'tutti' || el.category === category) &&
      el.price <= priceMax,
  )
}
 */
export default function ProductsFilter({ products }) {
  const [category, setCategory] = useState('tutti')
  const [priceMax, setPriceMax] = useState(1000)

  // TODO: Deriva i valori dallo stato, usa la funzione filterProducts
  const filteredProducts = filterProducts(products, category, priceMax)
  const resultsCount = 0

  return (
    <div className=' p-6'>
      {/* Filtri */}
      <div className='bg-white rounded-2xl shadow p-5 mb-6 flex flex-col gap-4'>
        <h2 className='text-xl font-semibold text-gray-800'>Filtro prodotti</h2>

        <div className='flex flex-col gap-1'>
          <label className='text-sm font-medium text-gray-600'>Categoria</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className='border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400'
          >
            <option value='tutti'>Tutti</option>
            <option value='abbigliamento'>Abbigliamento</option>
            <option value='elettronica'>Elettronica</option>
          </select>
        </div>

        <div className='flex flex-col gap-1'>
          <label className='text-sm font-medium text-gray-600'>
            Prezzo massimo:{' '}
            <span className='font-bold text-blue-600'>€{priceMax}</span>
          </label>
          <input
            type='range'
            min='0'
            max='1000'
            value={priceMax}
            onChange={(e) => setPriceMax(Number(e.target.value))}
            className='accent-blue-500'
          />
          <div className='flex justify-between text-xs text-gray-400'>
            <span>€0</span>
            <span>€1000</span>
          </div>
        </div>
      </div>

      {/* Risultati */}
      <div className='flex justify-between items-center mb-3 text-sm text-gray-500'>
        <span>
          {resultsCount} prodott{resultsCount === 1 ? 'o' : 'i'} trovat
          {resultsCount === 1 ? 'o' : 'i'}
        </span>
      </div>

      {filteredProducts.length > 0 ? (
        <ul className='flex flex-wrap gap-3'>
          {filteredProducts.map((el) => (
            <li
              key={el.id}
              className='bg-white rounded-xl shadow-sm border border-gray-100 px-5 py-3 flex justify-between items-center'
            >
              <div>
                <p className='font-medium text-gray-800'>{el.name}</p>
                <p className='text-xs text-gray-400 capitalize'>
                  {el.category}
                </p>
              </div>
              <span className='text-blue-600 font-semibold'>€{el.price}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className='text-center text-gray-400 py-10'>
          Nessun prodotto trovato
        </p>
      )}
    </div>
  )
}
