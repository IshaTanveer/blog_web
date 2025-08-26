import { useState } from 'react'
import conf from './Conf/Conf'

function App() {
  const [count, setCount] = useState(0)
  console.log(conf.appwrite_url)

  return (
    <>
       <h1>hi, it is a blog website</h1>
    </>
  )
}

export default App

