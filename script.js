const fs = require('fs').promises
const path = require('path')

require('dotenv').config()
const { readData, readHtml, checkName, checkAge, checkEmail, checkPassword } = require('./middleware')

const express = require('express')
const app = express()
app.use(express.static('pages'))
app.use(express.json())

app.get('/', readHtml, readData, async (req, res) => {
    const { page } = res.locals
    res.send(page)
})

app.get('/api/users', readData, async (req, res) => {
    const { users } = res.locals
    const { name, sort } = req.query

    if (name) {
        const filteredByName = users.filter(u => u.name.toLowerCase().indexOf(name.toLowerCase()) > -1)
        res.json(filteredByName)
    } else if (sort === 'minage') {
        const sortedAge = users.toSorted((a, b) => a.age - b.age)
        res.json(sortedAge)
    } else if (sort === 'maxage') {
        const sortedAge = users.toSorted((a, b) => b.age - a.age)
        res.json(sortedAge)
    }
    res.json(users)
})

app.get('/api/users/:id', readData, async (req, res) => {
    const { id } = req.params
    const { users } = res.locals
    const foundUser = users.find(u => u.id == id)
    if (!foundUser) {
        return res.status(404).json({ error: "User not found" })
    }
    res.json(foundUser)
})

app.post('/api/users', [readData, checkName, checkAge, checkEmail, checkPassword], async (req, res) => {
    const { users } = res.locals
    users.push(req.body)
    await fs.unlink(path.join(__dirname, 'db', 'users.json'))
    await fs.appendFile(path.join(__dirname, 'db', 'users.json'), JSON.stringify(users))
    res.status(200).json(users)
})

app.listen(process.env.port)
