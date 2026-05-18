function memo(f) {
    let cache = new Map();
    function g(x) {
        if (cache.has(x)) {
            return cache.get(x);
        }
        const result = f(x);
        cache.set(x, result);
        return result;
    }
    g.clear = function() {
        cache.clear();
    };
    g.size = function() {
        return cache.size;
    };

    Object.defineProperty(g, 'dimcache', {
        get: function() {
            return cache.size;
        },
    });
    return g;
}
let myfun = memo(function(x){return x-2});
console.log(myfun(10));
console.log(myfun(20));
console.log(myfun.size());
console.log(myfun.dimcache);
myfun.clear();
console.log(myfun.size());