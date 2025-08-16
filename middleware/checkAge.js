const checkAge = (req, res, next) => {
    const { age } = req.body
    if(!age || typeof(age) !== 'number') {
        return res.status(400).json({error: "invalid age"})
    }
    if(age < 18 || age > 65) {
        return res.status(400).json({error: "Sorry you must be 18-65 years old"})
    }
    next()
}

module.exports = {checkAge}