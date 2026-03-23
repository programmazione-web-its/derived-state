import { useState } from 'react'
import Input from './Input'
import Button from './Button'

// Funzioni per il calcolo - semplificate
function sum(arr) {
  let tot = 0
  for (let i = 0; i < arr.length; i++) tot += arr[i]
  return tot
}

function maxGrade(arr) {
  let max = arr[0]
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i]
    }
  }
  return max
}
function minGrade(arr) {
  let min = arr[0]
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i]
    }
  }
  return min
}

function countFailing(arr) {
  let failing = []
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 6) {
      failing.push(arr[i])
    }
  }
  return failing.length
}
function countPassing(arr) {
  let passing = []
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= 6) {
      passing.push(arr[i])
    }
  }
  return passing.length
}

// Funzioni per il calcolo: alternative con metodi array
/* ☝️ Qui riportate solo per conoscenza, va bene usare le versioni semplificate
 il risultato non cambia, è solo per farvi vedere come si scriverebbero usando JS moderno */

/* function sum(arr) {

  // 🔗 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce

  return arr.reduce((a, b) => a + b, 0)
} */

/* function maxGrade(arr) {

  // 🔗 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max

  return Math.max(...arr)
} */

/* function minGrade(arr) {

  // 🔗 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min

  return Math.min(...arr)
} */

/* function countInsufficienze(arr) {

  // 🔗 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter

  const count = arr.filter((el) => el < 6)  
  return count.length
} */

/* function countSufficienze(arr) {
    const count = arr.filter((el) => el >= 6)  
    return count.length
} */

export default function GradeStats() {
  const [grades, setGrades] = useState([7, 9, 5, 8, 6, 10, 4, 7])
  const [newGrade, setNewGrade] = useState('')
  // TODO: calcola tutti i valori come derived state
  // const media = 0
  // const votoMax = 0
  // const votoMin = 0
  // const sufficienze = 0
  // const insufficienze = 0
  const media = sum(grades) / grades.length
  const votoMax = maxGrade(grades)
  const votoMin = minGrade(grades)
  const sufficienze = countPassing(grades)
  const insufficienze = countFailing(grades)

  function addNewGrade() {
    if (!newGrade) return
    setGrades((prev) => [...prev, parseFloat(newGrade)])
  }

  return (
    <div className=' mt-10 bg-white rounded-2xl shadow-md p-6 space-y-3'>
      <h2 className='text-xl font-bold text-gray-800 mb-4'>Statistiche voti</h2>
      <div className='flex justify-between border-b pb-2 text-gray-700'>
        <span className='font-medium'>Media</span>
        <span>{media.toFixed(2)}</span>
      </div>
      <div className='flex justify-between border-b pb-2 text-gray-700'>
        <span className='font-medium'>Voto massimo</span>
        <span className='text-green-600 font-semibold'>{votoMax}</span>
      </div>
      <div className='flex justify-between border-b pb-2 text-gray-700'>
        <span className='font-medium'>Voto minimo</span>
        <span className='text-red-500 font-semibold'>{votoMin}</span>
      </div>
      <div className='flex justify-between border-b pb-2 text-gray-700'>
        <span className='font-medium'>Sufficienze</span>
        <span className='text-green-600 font-semibold'>{sufficienze}</span>
      </div>
      <div className='flex justify-between text-gray-700'>
        <span className='font-medium'>Insufficienze</span>
        <span className='text-red-500 font-semibold'>{insufficienze}</span>
      </div>
      <div className='mt-6 flex items-center gap-3'>
        <label className='text-gray-700 font-medium'>
          <Input
            label='Aggiungi un nuovo voto'
            value={newGrade}
            onChange={(e) => setNewGrade(e.target.value)}
            placeholder='7'
          />
        </label>
        <Button disabled={!newGrade} onClick={addNewGrade}>
          Aggiungi
        </Button>
      </div>
    </div>
  )
}
