const checkName = (req, res, next) => {
    const { name } = req.body
    if (!name || typeof (name) !== 'string') {
        return res.status(404).json({ error: "Invalid name" })
    }
    req.body.name = name.split('')[0].toUpperCase() + name.slice(1)
    next()
}

module.exports = { checkName }