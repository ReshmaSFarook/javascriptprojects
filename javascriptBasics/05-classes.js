class Cookie {
    constructor(name, isGlutenFree) {
        this.name = name;
        this.isGlutenFree = isGlutenFree;
    }
    eatCookie() {
        console.log("Eating " + this.name);
    }
}


const myCookie = new Cookie("Iced Oatmeal", true);

console.log(myCookie);
console.log(myCookie.name); // Output: Iced Oatmeal
console.log(myCookie.isGlutenFree);
 // Output: true
myCookie.isGlutenFree = false;
console.log(myCookie.isGlutenFree);
 // Output: false    
myCookie.name = "Chocolate Chip";
console.log(myCookie.name);
 // Output: Chocolate Chip
console.log(myCookie); // Output: Cookie { name: 'Chocolate Chip', isGluten
myCookie.eatCookie(); // Output: Eating Chocolate Chip