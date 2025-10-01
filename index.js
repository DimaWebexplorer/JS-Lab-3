const testArray = [5, 10, 56, 74, 32, 1, 0, 87, 4, 6, 8];

function sortArray(array, order = 'ASC') {
    const result = [...array];

    for (let i = 0; i < result.length; i++) {
        for (let j = i + 1; j < result.length; j++) {
            let shouldSwap = false;

            switch (order) {
                case 'DESC':
                    shouldSwap = result[i] < result[j];
                    break;
                case 'ASC':
                default:
                    shouldSwap = result[i] > result[j];
                    break;
            }

            if (shouldSwap) {
                let temp = result[i];
                result[i] = result[j];
                result[j] = temp;
            }
        }
    }

    return result;
}

console.log("Sort:")
console.log("ASC:", sortArray(testArray, 'ASC'));
console.log("DESC:", sortArray(testArray, 'DESC'));
console.log("Without order:", sortArray(testArray));

function binarySearch(array, target) {
    let left = 0;
    let right = array.length - 1;

    const isAscending = array.length < 2 || array[0] <= array[array.length - 1];

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (array[mid] === target) {
            return mid;
        }

        if ((array[mid] < target) ^ !isAscending) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

const sortedAscArray = sortArray(testArray, 'ASC');
const sortedDescArray = sortArray(testArray, 'DESC');

console.log("Binary Search:")
console.log("Binary Search ASC (32):", binarySearch(sortedAscArray, 32));
console.log("Binary Search DESC (32):", binarySearch(sortedDescArray, 32));
console.log("Binary Search ASC (100):", binarySearch(sortedAscArray, 100));
console.log("Binary Search DESC (100):", binarySearch(sortedDescArray, 100));

function isValidBrackets(str) {
    const stack = [];
    const pairs = {
        '(': ')',
        '[': ']',
        '{': '}'
    };
    const closingBrackets = new Set([')', ']', '}']);

    for (let char of str) {
        if (pairs[char]) {
            stack.push(char);
        } else if (closingBrackets.has(char)) {
            if (stack.length === 0) {
                return false;
            }

            const lastOpening = stack.pop();

            if (pairs[lastOpening] !== char) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

console.log("ValidBrackets:");
console.log("()", isValidBrackets("()"));
console.log("()[{]{}", isValidBrackets("()[{]{}"));
console.log("([{}])", isValidBrackets("([{}])"));
console.log("текст (с [корректными {скобками}])", isValidBrackets("текст (с [корректными {скобками}])"));
console.log("текст (с [{некорректными {скобками}])", isValidBrackets("текст (с [{некорректными {скобками}])"));
console.log("текст без скобок", isValidBrackets("текст без скобок"));