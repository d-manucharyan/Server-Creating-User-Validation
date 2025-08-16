const fs = require('fs').promises
const path = require('path')

const readHtml = async (req, res, next) => {
    try {
        const page = await fs.readFile(path.join(__dirname, '..', 'pages', 'index.html'), 'utf-8')
        res.locals.page = page
        next()
    } catch(err) {
        res.status(404).json({error: 'Page Not Found'})
    }
}

module.exports = {readHtml}