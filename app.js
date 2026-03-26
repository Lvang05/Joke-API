const express = require('express')
const app = express()

const port = 3000

app.use(express.json())

app.get('/', (request, response) => {
    response.sendFile(__dirname + '/index.html')
})

const apiJokes = [
    {
        id: 1,
        joke: "Why did the scarecrow win an award?",
        punchline: "Because he was outstanding in his field."
    },
    {
        id: 2,
        joke: "Why did the bicycle fall over?",
        punchline: "Because it was two-tired."
    },
    {
        id: 3,
        joke: "Why don't skeletons fight each other?",
        punchline: "They don't have the guts."
    },
    {
        id: 4,
        joke: "What do you call fake spaghetti?",
        "punchline": "An impasta."
    },
    {
        id: 5,
        joke: "Why did the math book look sad?",
        punchline: "Because it had too many problems."
    },
    {
        id: 6,
        joke: "Why can't your nose be 12 inches long?",
        punchline: "Because then it would be a foot."
    },
    {
        id: 7,
        joke: "What do you call cheese that isn't yours?",
        punchline: "Nacho cheese."
    },
    {
        id: 8,
        joke: "Why did the golfer bring two pairs of pants?",
        punchline: "In case he got a hole in one."
    },
    {
        id: 9,
        joke: "Why did the computer go to the doctor?",
        punchline: "Because it caught a virus."
    },
    {
        id: 10,
        joke: "Why don't eggs tell jokes?",
        punchline: "They'd crack each other up."
    }
]


app.get('/api/v1/random-joke', (request, response) => {
    const index = Math.floor(Math.random() * apiJokes.length)
    response.send(apiJokes[index])
})

app.listen(port, () => {
    console.log(`Joke API server running at http://localhost:${port}`)
})