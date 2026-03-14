
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './redux/store'
import { increment, decrement } from './redux/slice/counterSlice'

function App() {
  const count = useSelector((state: RootState) => state.value)
  const dispatch = useDispatch()

 

  return (
    <>
         <div>
      <div>
        <button
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <span>{count}</span>
        <button
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
      </div>
    </div>
    </>
  )
}

export default App
