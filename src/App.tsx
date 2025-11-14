import { useState } from "react"
import GetJoke from "./components/GetJoke"

const App = () => {
  interface Joke {
    id: string
    joke: string
    status: number
  }
  const [jokes, setJokes] = useState<Joke[]>([])

  const addNewJoke = (theJoke: Joke) => {
    setJokes([...jokes, theJoke])
  }

  return (
    <div className="h-screen w-screen flex flex-col items-center">
      <div className="text-2xl my-8">Joke Box</div>
      <GetJoke addNewJoke={addNewJoke} />
      {jokes?.map(jk => (
        jk.joke
      ))}
    </div>
  )
}

export default App