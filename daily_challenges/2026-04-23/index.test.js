const get_direction = require("./index");

test("should return  forward", () => {
    expect(get_direction("10:00", "12:00")).toBe("forward")
});
test("should return backward", () => {
    expect(get_direction("11:00", "05:00")).toBe("backward")
});
test("should return  equal", () => {
    expect(get_direction("00:00", "12:00")).toBe("equal")
});
test("should return  forward", () => {
    expect(get_direction("15:45", "01:10")).toBe("forward")
});
test("should return backward", () => {
    expect(get_direction("03:30", "19:50")).toBe("backward")
});
test("should return  equal", () => {
    expect(get_direction("06:30", "18:30")).toBe("equal")
});