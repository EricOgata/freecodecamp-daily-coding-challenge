const itemsDictionary = {
    "bottle": 10,
    "can": 6,
    "bag": 8,
    "tire": 35,
    "straw": 4,
    "cardboard": 3,
    "newspaper": 3,
    "shoe": 12,
    "electronics": 25,
    "battery": 18,
    "mattress": 38
};

function getCleanupScore(items) {
    let lastItem;
    let lastItemStreak = 0;
    let totalScore = 0;

    items.forEach((item, index) => {

        if (Array.isArray(item)) {
            lastItem = null;
            lastItemStreak = 0;
            if (item[0] !== "rare") return;
            let itemScore = item[1];
            if ((index + 1) % 5 === 0) {
                itemScore = itemScore * (((index + 1) / 5) + 1);
            }
            totalScore += itemScore;
            return;
        }
        if (lastItem && lastItem === item) {
            lastItemStreak++;
        } else {
            lastItemStreak = 0;
        }
        let itemScore = itemsDictionary[item] + lastItemStreak;
        if ((index + 1) % 5 === 0) {
            itemScore = itemScore * (((index + 1) / 5) + 1);
        }
        totalScore += itemScore;
        lastItem = item;
    })
    return totalScore;
}

module.exports = getCleanupScore;