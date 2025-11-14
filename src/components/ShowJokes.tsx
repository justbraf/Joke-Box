interface Joke {
    id: string
    joke: string
    status: number
}

const ShowJokes = (jokesArr) => {
    return (
        <div>
            {
                jokesArr?.map((jk) => (
                    jk.joke
                ))
            }
        </div>
    )
}

export default ShowJokes