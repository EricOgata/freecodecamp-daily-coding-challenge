const { decompress } = require('./index');

test("Should return ''", () => {
    expect(decompress("")).toBe("");
});

test("Should return 'practice makes perfect and perfect practice makes perfect'", () => {
    expect(decompress("practice makes perfect and 3 1 2 3")).toBe("practice makes perfect and perfect practice makes perfect")
});

test("Should return 'hello hello hello'", () => {
    expect(decompress("hello 1 1")).toBe("hello hello hello")
});

test("Should return 'the cat sat on the mat on which the cat sat'", () => {
    expect(decompress("the cat sat on 1 mat 4 which 1 2 3")).toBe("the cat sat on the mat on which the cat sat")
});

test("Should return 'the more you know the more you realize you don't know'", () => {
    expect(decompress("the more you know 1 2 3 realize 3 don't 4")).toBe("the more you know the more you realize you don't know")
});

test("Should return 'lorem ipsum dolor sit per elit donec sit nostra libero per donec ligula sit gravida at elit vitae a elit sodales donec en donec at dolor nam ligula dignissim risus at ligula per nam ipsum ipsum gravida en elit per ipsum ligula en gravida per sodales sit at nam lorem sit per libero en ipsum elit sit sodales sit risus elit risus ipsum elit at gravida vitae en dignissim nam sit vitae sollicitudin per nostra per sit libero'", () => {
    expect(decompress("lorem ipsum dolor sit per elit donec 4 nostra libero 5 7 ligula 4 gravida at 6 vitae a 6 sodales 7 en 7 16 3 nam 13 dignissim risus 16 13 5 27 2 2 15 23 6 5 2 13 23 15 5 21 4 16 27 1 4 5 10 23 2 6 4 21 4 30 6 30 2 6 16 15 18 23 29 27 4 18 sollicitudin 5 9 5 4 10")).toBe("lorem ipsum dolor sit per elit donec sit nostra libero per donec ligula sit gravida at elit vitae a elit sodales donec en donec at dolor nam ligula dignissim risus at ligula per nam ipsum ipsum gravida en elit per ipsum ligula en gravida per sodales sit at nam lorem sit per libero en ipsum elit sit sodales sit risus elit risus ipsum elit at gravida vitae en dignissim nam sit vitae sollicitudin per nostra per sit libero")
});
