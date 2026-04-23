const getCleanupScore = require("./index");

test("Should return 44", () => {
    expect(getCleanupScore(["bottle", "straw", "shoe", "battery"])).toBe(44);
});

test("Should return 58", () => {
    expect(
        getCleanupScore(["electronics", "straw", "newspaper", "bottle", "bag"])
    ).toBe(58);
});

test("Should return 79", () => {
    expect(
        getCleanupScore(["shoe", "can", "can", "can", "bottle", "bottle", "straw", "straw", "straw"])
    ).toBe(79);
});
test("Should return 358", () => {
    expect(
        getCleanupScore(["mattress", ["rare", 80], "tire", "tire", "tire", ["rare", 95]])
    ).toBe(358);
});

test("Should return 383", () => {
    expect(
        getCleanupScore(["bottle", "can", "can", "shoe", "shoe", ["rare", 56], "bottle", "bottle", "can", "can", "electronics", "bottle", ["rare", 48], "bottle", "can", "can", "can", "can", "can", "can", "can"])
    ).toBe(383);
});
