function camelize(str) {
    for (let i = 1; i < str.length; i++) {
        if (str[i - 1] === '-') {
            str = str.slice(0, i) + str[i].toUpperCase() + str.slice(i + 1);
        }
    }
    return str.replace(/-/g, '');
}
console.log(camelize("background-color")) // == 'backgroundColor';



function filterRange(arr, a, b) {
    return arr.filter(item => (a <= item && item <= b));
}


function filterRangeInPlace(arr, a, b) {
    for (let i = 0; i < arr.length; i++) {
        let val = arr[i];
        if (val < a || val > b) {
            arr.splice(i, 1);
            i--;
        }
    }
}