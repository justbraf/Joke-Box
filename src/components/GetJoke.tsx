import { useEffect, useState } from "react"

interface Joke {
    id: string
    joke: string
    status: number
}
interface getJokeComponent {
    addNewJoke: (theJoke: Joke) => void
}

const GetJoke = ({ addNewJoke }: getJokeComponent) => {
    // temp storage for joke
    const [newJoke, setNewJoke] = useState<Joke>()

    // retrieve joke from api
    const getNewJoke = (url: string) => {
        fetch(url, {
            headers: {
                Accept: "application/json"
            }
        })
            .then((res) => res.json())
            .then((data: Joke) => {
                console.log(data)
                setNewJoke(data)
            })
    }

    useEffect(() => {
        const URL = "https://icanhazdadjoke.com/"
        getNewJoke(URL)
    }, [])

    const handleRefresh = () => {
        getNewJoke("https://icanhazdadjoke.com/")
    }

    const handleAddJoke = () => {
        addNewJoke(newJoke)
    }

    return (
        <div className="flex flex-col w-5/8 bg-slate-100 p-4 round-md">
            <h1 className="text-lg mb-6 text-center">{newJoke?.joke}</h1>
            <div className="flex justify-end">
                <button className="border-2 border-blue-400 rounded-lg p-1 cursor-pointer hover:bg-blue-600 hover:text-white" onClick={handleRefresh}>Refresh Joke</button>
                <button className="border-2 border-blue-400 rounded-lg p-1 cursor-pointer hover:bg-blue-600 hover:text-white ml-4" onClick={handleAddJoke}>Add Joke to Library</button>
            </div>
        </div>
    )
}

export default GetJoke