function canPlaceFlowers(flowerbed, n) {
    zeroCount = 0;
    for (let i = 0; i<flowerbed.length;  i++) {
        if (flowerbed[i] === 0) {
            // console.log("great success");
            zeroCount ++
            // console.log(zeroCount)
        };
}
console.log(zeroCount);




}






console.log(canPlaceFlowers([1,0,0,0,1], 1)); // Expect true
console.log(canPlaceFlowers([1,0,0,0,1], 2)); // Expect false


// input_example1
// flowerbed = [1,0,0,0,1], n = 1

// input_example2
// flowerbed = [1,0,0,0,1], n = 2
