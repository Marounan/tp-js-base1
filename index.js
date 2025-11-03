// Import des modules
import message, { PI, carre } from "./mathUtils.js";



console.log("=== EXERCICE 1: Variables et portée ===");
var x = 5;
let y = 10;
const z = 15;

console.log("Avant réassignation - x:", x, "y:", y, "z:", z);

// Réassignation
x = 50;
y = 100;

console.log("Après réassignation - x:", x, "y:", y, "z:", z);
console.log("const ne peut pas être réassigné");

console.log("\n=== EXERCICE 2: Portée ===");

function testScope() {
    if (true) {
        var a = "var visible partout";
        let b = "let visible ici seulement";
        console.log("Dans le bloc - a:", a, "b:", b);
    }
    console.log("Hors du bloc - a:", a);
    // console.log("Hors du bloc - b:", b); //  Erreur: b is not defined
}
testScope();

// ==========================================
// Fonctions classiques et fléchées
// ==========================================

console.log("\n=== EXERCICE 3: Fonctions ===");

function sayHello(name) {
    return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Alice"));
console.log(sayHelloArrow("Bob"));

console.log("\n=== EXERCICE 4: Portée de this ===");
const person = {
    name: "Sara",
    sayHello: function() {
        console.log("Bonjour " + this.name); // ✅ "Bonjour Sara"
    },
    sayHelloArrow: () => {
        // Dans Node.js, this est différent du navigateur
        console.log("Fonction fléchée - Bonjour " + (this ? .name || "undefined"));
    }
};
person.sayHello();
person.sayHelloArrow();

// ==========================================
// Import/Export de modules
// ==========================================

console.log("\n=== IMPORT/EXPORT DE MODULES ===");
message();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

// ==========================================
// Tableaux et méthodes modernes
// ==========================================

console.log("\n=== EXERCICE 5: Manipulation de base ===");
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);

console.log("\n=== EXERCICE 6: map, filter, reduce ===");
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log("Nombres doublés:", nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log("Nombres pairs:", nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log("Somme totale:", nums.reduce((sum, n) => sum + n, 0));

console.log("\n=== EXERCICE 7: find, some, every ===");
console.log("Premier nombre > 3:", nums.find(n => n > 3));
console.log("Contient des nombres < 0?:", nums.some(n => n < 0));
console.log("Tous les nombres > 0?:", nums.every(n => n > 0));

// ==========================================
// Objets et déstructuration
// ==========================================

console.log("\n=== EXERCICE 8: Déstructuration ===");
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
console.log("fullName:", fullName);
console.log("rest:", rest);

// ==========================================
// Asynchronisme et Promesses
// ==========================================

console.log("\n=== EXERCICE 9: Promise simple ===");
const p = new Promise((resolve) => {
    setTimeout(() => resolve("Opération terminée !"), 1000);
});

p.then(result => console.log(result));

console.log("\n=== EXERCICE 10: async/await ===");
async function getUsers() {
    try {
        console.log("Tentative de récupération des utilisateurs...");
        // Note: fetch peut ne pas fonctionner dans certains environnements Node.js
        // On simule une réponse pour l'exercice
        const mockUsers = [
            { id: 1, name: "John Doe", email: "john@example.com" },
            { id: 2, name: "Jane Smith", email: "jane@example.com" }
        ];

        // Simulation d'un délai réseau
        await new Promise(resolve => setTimeout(resolve, 500));

        console.log("Utilisateurs récupérés:", mockUsers.length);
        console.log("Premier utilisateur:", mockUsers[0].name);

    } catch (e) {
        console.error("Erreur :", e.message);
        console.log("(Note: fetch n'est pas disponible dans cet environnement Node.js)");
    }
}
getUsers();

// ==========================================
// Fonctions avancées et opérateurs modernes
// ==========================================

console.log("\n=== EXERCICE 11: Template literals ===");
const namePerson = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${namePerson}, il est ${hour}h`);

console.log("\n=== EXERCICE 12: Spread / Rest ===");
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log("Tableau étendu:", arr2);

function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
console.log("Somme de 1,2,3,4:", sum(1, 2, 3, 4));

console.log("\n=== EXERCICE 13: Optional chaining et Nullish coalescing ===");
const settings = { theme: null };
console.log(settings.theme ? ? "light"); // light 
const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile ? .email); // x@y.com 
console.log(user2.address ? .city);

// ==========================================
// Gestion des produits
// ==========================================

console.log("\n=== GESTION DES PRODUITS ===");
const produits = [
    { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
    { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
    { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();
console.log("Date d'aujourd'hui:", aujourdHui.toISOString().split('T')[0]);

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides:");
valides.forEach(p => console.log(`  - ${p.nom}: ${p.prix}DH (expire: ${p.expireLe})`));
console.log("Total:", total, "DH");



setTimeout(() => {
    console.log("\n" + "=".repeat(50));
    console.log("=== TP JAVASCRIPT MODERNE TERMINÉ AVEC SUCCÈS ===");
    console.log("=".repeat(50));
}, 2000);