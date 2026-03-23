export default function Input({ label, ...props }) {
  return (
    <label>
      {label}
      <input
        {...props}
        className='ml-2 w-16 border border-gray-300 rounded-lg px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-blue-400'
      />
    </label>
  )
}
