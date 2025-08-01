const cookie={
    name: "Chocolate Chip",
    isGlutenFree: false,
    eatCookie:function(){
        console.log("Eating " + this.name);
    }
};


console.log(cookie);
console.log(cookie.name)
cookie.eatCookie(); // Output: Eating Chocolate Chip
cookie.isGlutenFree = true;
console.log(cookie.isGlutenFree); // Output: true
cookie.name = "Oatmeal Raisin";
console.log(cookie.name); // Output: Oatmeal Raisin
console.log(cookie); // Output: { name: 'Oatmeal Raisin', isGl */