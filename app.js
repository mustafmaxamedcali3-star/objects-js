// let person={
//     name :"ali" ,
//     age :21 ,
//     magor :"information technology",
//     grade : "A"
// } 
// console.log(person); 

// let car={
//     brand :"toyota" ,
//     model:"corolla" ,
//     colar :"blue",
//     year: 2023
// } 
// console.log(car.brand);
// console.log(car.model);


// let student ={
//     name:"ahmed",
//     age:19,
//     major:"information technology",
//     greet:function (){
//         console.log("hello my name is"+ this.name)
//     }
// } 
// student.greet()



// employee = {
//     name:"fatima",
//     postion:"developer",
//     department:"IT",
//     salery:900
// } 


// for( let key in employee){
//     console.log(key+":"+employee[key]);
// }





// product = {
//     name:"laptop",
//     price:900,
//     features:["8GB RAM","256SSD","COREi5"],
//     supplier:{name:"somtech",
//         country:"somalia"
//     }
// } 
// console.log(product.name); 
// console.log(product.features);
// console.log(product.supplier.name);




// const employee1 = {
//     name: "Fatima",
//     position: "Developer",
//     department: "IT",
//     salary: 900
// };

// for (let key in employee1) {
//     console.log(key + ": " + employee1[key]);
// }



// const student5 = {
//     name: "Hassan",
//     age: 21,
//     major: "Computer Science",
//     grade: "A"
// };

// console.log(Object.keys(student5));



// const student6 = {
//     name: "Maryan",
//     age: 20,
//     major: "Data Science",
//     grade: "B"
// };

// console.log(Object.values(student6));



// const product2 = {
//     name: "Phone",
//     price: 350,
//     category: "Electronics",
//     stock: 20
// };

// console.log(Object.entries(product2));



// const student7 = {
//     name: "Ahmed",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "Python", "SQL"]
// };

// console.log(student7.name);
// console.log(student7.courses);



// const employee2 = {
//     name: "Hodan",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"]
// };

// console.log(employee2.name);
// console.log(employee2.skills);



// const restaurant = {
//     name: "Hodan Restaurant",
//     location: "Mogadishu",
//     menu: ["Rice", "Pasta", "Chicken", "Fish"]
// };

// console.log(restaurant.name);
// console.log(restaurant.menu[0]);
// console.log(restaurant.menu[restaurant.menu.length - 1]);



// const student8 = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// };

// student8.courses.push("NLP");
// student8.courses[3] = "SQL";

// console.log(student8);



// const student9 = {
//     name: "Abdullahi",
//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// };

// console.log(student9.name);
// console.log(student9.address.city);



// const customer2 = {
//     name: "Khadra",
//     account: {
//         accountNumber: "ACC5001",
//         accountType: "Savings",
//         balance: 3200
//     }
// };

// console.log(customer2.name);
// console.log(customer2.account.balance);



// const employee3 = {
//     name: "Hassan",
//     position: "IT Manager",
//     contact: {
//         phone: "0611122334",
//         email: "hassan@company.com"
//     }
// };

// employee3.contact.phone = "0619999999";

// console.log(employee3.contact);



// const student10 = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// };

// console.log(student10.name);
// console.log(student10.courses[1]);
// console.log(student10.address.city);


// const product3 = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],
//     supplier: {
//         name: "SomTech",
//         country: "Somalia"
//     }
// };

// console.log(product3.name);
// console.log(product3.features);
// console.log(product3.supplier.name);



// function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }

// const student11 = new Student("Ali", 20, "Computer Science");
// const student12 = new Student("Amina", 22, "Data Science");

// console.log(student11);
// console.log(student12);



// class Car {
//     constructor(brand, year) {
//         this.brand = brand;
//         this.year = year;
//     }

//     showInfo() {
//         console.log(this.brand + " - " + this.year);
//     }
// }

// const car2 = new Car("Toyota", 2022);
// const car3 = new Car("BMW", 2024);

// car2.showInfo();
// car3.showInfo();



const jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

const student13 = JSON.parse(jsonData);

console.log(student13.name);
console.log(student13.courses);

student13.university = "Jamhuriya University";

const updatedJson = JSON.stringify(student13);

console.log(updatedJson);
