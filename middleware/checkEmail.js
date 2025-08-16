const checkEmail = (req, res, next) => {
    const { email } = req.body
    const { users } = res.locals
    const emailExists = users.find(u => u.email === email)
    const reg = /^[A-Za-z0-9._%+-]+@[A-Za-z]+\.[A-Za-z]{2,}$/;

    if (!email || typeof (email) !== 'string' || !reg.test(email)) {
        return res.status(400).json({ error: "Invalid email" })
    }
    if (emailExists) {
        return res.status(400).json({ error: "This email has already registered" })
    }
    next()
}

module.exports = {checkEmail}