const checkPassword = (req, res, next) => {
    const { password } = req.body
    if (!password || typeof (password) !== 'string') {
        return res.status(400).json({ error: "Invalid password" })
    }

    let minLength = password.length >= 5
    let hasLowerCase = false
    let hasUpperCase = false
    let hasSpecial = false
    let specials = "~!@#$%^&*()_-+={[}]|\:;<,>.?/"

    for (let i = 0; i <= password.length; i++) {
        let char = password[i]
        if (char >= 'A' && char <= 'Z') {
            hasUpperCase = true
        } else if (char >= 'a' && char <= 'z') {
            hasLowerCase = true
        } else if (specials.includes(char)) {
            hasSpecial = true
        }
    }

    let isValid = minLength && hasLowerCase && hasUpperCase && hasSpecial

    if (!isValid) {
        return res.status(400).json({
            isValid: isValid,
            errors: {
                length: !minLength ? "Password must include at least 5 characters" : null,
                lowercase: !hasLowerCase ? "Password must include at least 1 lowercase" : null,
                uppercase: !hasUpperCase ? "Password must include at least 1 upercase" : null,
                specials: !hasSpecial ? "Password must include at least 1 special" : null,
            }
        })
    }
    next()
}

module.exports = { checkPassword }