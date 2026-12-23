import Button from './components/Button'
import Counter from './components/Counter'
import ThemeSwap from './components/ThemeSwap'

const App = () => {
  return (
    <div>
      <h1 className="text-6xl font-bold">Hello World</h1>
      <div>
        <Button label="Red Button" color="red" />
        <Button label="Blue Button" color="blue" />
      </div>
      <div>
        <Counter />
      </div>
      <div className="p-5">
        <ThemeSwap />
      </div>
    </div>
  )
}

export default App
