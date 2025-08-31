import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome to React + Vite
        </h1>
        
        <div className="mb-6">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors duration-200"
          >
            Count is {count}
          </button>
        </div>

        <p className="text-gray-600 mb-4">
          Edit <code className="bg-gray-200 px-2 py-1 rounded text-sm">src/App.jsx</code> and save to test HMR
        </p>

        <div className="flex justify-center space-x-4 text-sm text-gray-500">
          <a 
            href="https://vitejs.dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors duration-200"
          >
            Learn Vite
          </a>
          <a 
            href="https://react.dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors duration-200"
          >
            Learn React
          </a>
        </div>
      </div>
    </div>
  )
}

export default App