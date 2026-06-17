/* =========================================================================
   1. STRING MANIPULATION FUNCTIONS (Fonctions sur les chaînes de caractères)
   ========================================================================= */

// Reverse a String : Inverse une chaîne de caractères
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Count Characters : Compte le nombre de caractères d'une chaîne
function countCharacters(str) {
    return str.length;
}

// Capitalize Words : Met en majuscule la première lettre de chaque mot
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}


/* =========================================================================
   2. ARRAY FUNCTIONS (Fonctions sur les tableaux)
   ========================================================================= */

// Find Maximum and Minimum : Trouve le maximum et le minimum d'un tableau
function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

// Sum of Array : Calcule la somme de tous les éléments d'un tableau
function sumOfArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// Filter Array : Filtre les éléments selon une condition donnée (via une fonction de rappel)
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}


/* =========================================================================
   3. MATHEMATICAL FUNCTIONS (Fonctions mathématiques)
   ========================================================================= */

// Factorial : Calcule le factoriel d'un nombre (ex: 5! = 5 * 4 * 3 * 2 * 1)
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// Prime Number Check : Vérifie si un nombre est premier
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// Fibonacci Sequence : Génère la suite de Fibonacci jusqu'à un nombre 'n' de termes
function generateFibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return;
    
    let sequence =;
    while (sequence.length < terms) {
        let nextNumber = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        sequence.push(nextNumber);
    }
    return sequence;
}


/* =========================================================================
   EXEMPLES DE TEST (Pour afficher et vérifier les résultats dans votre console)
   ========================================================================= */
console.log("--- Tests Strings ---");
console.log(reverseString("hello")); // "olleh"
console.log(countCharacters("JavaScript")); // 10
console.log(capitalizeWords("hello world from abidjan")); // "Hello World From Abidjan"

console.log("\n--- Tests Tableaux ---");
const monTableau = '' ;
console.log("Max :", findMax(monTableau)); // 21
console.log("Min :", findMin(monTableau)); // 3
console.log("Somme :", sumOfArray(monTableau)); // 50
console.log("Nombres pairs (Filtrés) :", filterArray(monTableau, num => num % 2 === 0)); // [12]

console.log("\n--- Tests Maths ---");
console.log("Factoriel 5 :", factorial(5)); // 120
console.log("Est-ce que 7 est premier ? :", isPrime(7)); // true
console.log("Fibonacci (7 termes) :", generateFibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]
