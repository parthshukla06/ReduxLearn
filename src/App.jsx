import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from './redux/features/counterSlice'

const App = () => {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <h1>Redux Toolkit Counter App</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>Increament</button>
      <button onClick={() => dispatch(decrement())}>Decreament</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  )
}

export default App
 