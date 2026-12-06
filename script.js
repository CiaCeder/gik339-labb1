console.log("hej");
//console.log(a)
console.log(b)
//console.log(c)
{

    let a = 5
    var b = 77
    const c = 4
    console.log(b)
    console.log(a)
    console.log(c)
}
//console.log(a)
console.log(b)
//console.log(c)
/*
Jag märkte att let och const bara är tillgängliga inom blocket där de deklareras,
medan var även går att komma åt utanför blocket.
När jag använder console.log() före blocket får jag undefined
eftersom variabeln b har deklarerats men ännu inte fått sitt värde.
Inuti blocket kan jag skriva ut alla tre variabler, förutsatt att console.log()
skrivs efter att de deklarerats.
efter blocket kommer jag bara åt b. 
Det fick mig att förstå varför både valet av variabeltyp
och placeringen av console.log() spelar roll.
*/ 

const add = (num1, num2) => {
    console.log(num1 == 0);
    console.log(num2 === '0');
    console.log(num2 === 0);
    console.log(num1 == NaN);

    console.log(num1 ? "truthy" : "falsy");

    if (
        num1 != null &&
        num2 != null &&
        typeof num1 === "number" &&
        typeof num2 === "number" &&
        !isNaN(num1) &&
        !isNaN(num2)
    ) {
        return num1 + num2;
    } else {
        return "Felaktig input";
    }
};
/*
Uppgift 3
Om jag hade använt let istället för const hade jag kunnat
tilldela variabeln add ett nytt värde eller en annan funktion
senare i koden. Med const kan jag inte göra det.

Om jag istället hade använt en funktionsdeklaration
hade det sett ut så här:

function add(num1, num2) {return num1 + num2;}

Att en funktion returnerar något innebär att den skickar
tillbaka ett värde till platsen funktionen anropades.
som nu returneras summan av num1 och num2,
som jag sedan kan använda vidare i koden.
*/
/* Uppgift 4
En ternary operator är ett kortare sätt att skriva ett
enkelt if-else-villkor. Den väljer mellan två värden
beroende på om villkoret är sant eller falskt.

Skillnaden mellan == och === är att == tillåter
typomvandling vid jämförelsen, medan === jämför både
värdet och datatypen.

Jag använde != null för att kontrollera att parametrarna
varken är null eller undefined. Sedan använde jag typeof
för att kontrollera att båda parametrarna är av typen
number och !isNaN för att utesluta NaN. Genom att använda
&& ser jag till att alla villkor måste vara sanna innan
funktionen returnerar summan.
*/
const num1 = 0;
let arg1;
let sum = false;

// Test 1
console.log(add(sum, 1));

// Test 2
console.log(add("0", 3));

// Test 3
console.log(add(3, "num1"));

// Test 4
console.log(add(-5, num1));

// Test 5
console.log(add(arg1, 7));

// Test 6
console.log(add());

// Skriv ut variablerna
console.log(num1);
console.log(sum);
/*
En variabel används för att lagra ett värde.
En parameter är det namn som används för det inskickade
värdet inuti funktionen, medan ett argument är det
värde som skickas in när funktionen anropas.

När jag skriver ut num1 utanför funktionen får jag 0.
Det beror på att parametern num1 har ett eget scope
inuti funktionen och därför inte är samma variabel
som den utanför. Sum har fortfarande värdet false.

Test 4:
När jag anropar add(-5, num1) får parametern num1
värdet -5 och num2 värdet 0.

Den första jämförelsen blir false eftersom -5 inte är 0.
Den andra blir false eftersom 0 och '0' har olika datatyper.
Den tredje blir true eftersom 0 är samma värde och datatyp.
Den fjärde blir false eftersom NaN inte är lika med något,
inte ens sig självt.

Villkorsoperatorn skriver ut "truthy" eftersom -5
är ett truthy-värde. Villkoren i if-satsen uppfylls
eftersom båda parametrarna är siffror och funktionen
returnerar därför -5.

Test 1: Felaktig input eftersom false är ett bool-värde.
Test 2: Felaktig input eftersom "0" är en sträng.
Test 3: Felaktig input eftersom "num1" är en sträng.
Test 5: Felaktig input eftersom arg1 är undefined.
Test 6: Felaktig input eftersom båda parametrarna
är undefined.
*/
