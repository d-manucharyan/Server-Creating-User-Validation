const { readData } = require("./readData");
const { readHtml } = require("./readHtml");
const { checkName } = require("./checkName");
const { checkAge } = require("./checkAge");
const { checkEmail } = require("./checkEmail");
const { checkPassword } = require("./checkPassword");

module.exports = {
    readData,
    readHtml,
    checkName,
    checkAge,
    checkEmail,
    checkPassword
}