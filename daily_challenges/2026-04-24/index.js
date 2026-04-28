function compress(str) {
    const map = new Map();
    const compressedString = str.split(" ").map((word, index) => {
        if (!map.has("" + word)) {
            map.set("" + word, index + 1);
            return word;
        }
        return map.get("" + word);
    })
    return compressedString.join(" ");
}

module.exports = { compress };