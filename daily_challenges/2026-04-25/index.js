function decompress(str) {
    if (!str) return "";
    const splittedString = str.split(" ");
    return splittedString.map(word => {
        if (isNaN(word)) return word;
        return splittedString[word - 1]
    }).join(" ")
}

module.exports = { decompress };