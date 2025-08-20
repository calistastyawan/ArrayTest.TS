interface Employee {
    id: string;
    name: string;
    department: string;
    salary: number;
    rating: number;
}

const employees: Employee[] = [
    {id: `1`, name: `Alice`, department: `Engineering`, salary: 9000, rating: 5},
    {id: `2`, name: `Bob`, department: `HR`, salary: 7000, rating: 3},
    {id: `3`, name: `Charlie`, department: `Engineering`, salary: 8500, rating: 4},
    {id: `4`, name: `Diana`, department: `Sales`, salary: 6000, rating: 5},
    {id: `5`, name: `Ethan`, department: `Engineering`, salary: 10000, rating: 2},
] 

/** Task a */
const upperCaseNames = employees.map(
    employee => employee.name.toUpperCase()
);
console.table(upperCaseNames)


/** Task b */
const filteredEmployees = employees.filter(
    employee => employee.salary > 8000 && employee.rating >=4
)
console.table(filteredEmployees)


/** Task c */
const firstEngRating5 = employees.find(
    employee => employee.department === "Engineering" && employee.rating === 5
)
console.table(firstEngRating5)



/** Case Study 2 */


interface Books {
    isbn: number;
    title: string;
    author: string;
    year: number;
    available: boolean;
}

const library: Books[] = [
    {isbn: 111, title: `1984`, author: `George Orwell`, year: 1949, available: true},
    {isbn: 222, title: `The Hobbit`, author: `J.R.R. Tolkien`, year: 1937, available: false},
    {isbn: 333, title: `Sapiens`, author: `Yuval N. Harari`, year: 2011, available: true},
    {isbn: 444, title: `Animal Farm`, author: `George Orwell`, year: 1945, available: true},
    {isbn: 555, title: `Harry Potter`, author: `J.K. Rowling`, year: 1997, available: false},
]

/** Task a */
const bookYear = library.map(
    book => book.year < 2000
)
console.table(bookYear)


/** Task b */
const availableBook = library.filter(
    book => book.author === `George Orwell` && book.available
)
console.table(availableBook)


/** Task c */
const uavailableBook = library.find(
    library => {
        const {available} = library
        return available === false
    }
)
console.table(uavailableBook)



/** Case Study 3 */


interface Courses {
    id: string;
    title: string;
    category: string;
    students: number;
    rating: number;
}

const OnlineCourse: Courses[] = [
    {id: `1`, title: `JavaScript Mastery`, category: `Progamming`, students: 6000, rating: 4.8},
    {id: `2`, title: `UI/UX Basics`, category: `Design`, students: 2000, rating: 4.2},
    {id: `3`, title: `React Advanced`, category: `Progamming`, students: 4500, rating: 4.6},
    {id: `4`, title: `Digital Marketing`, category: `Marketing`, students: 3500, rating: 4.0},
    {id: `5`, title: `TypeScript Complete`, category: `Progamming`, students: 2500, rating: 4.9},
]

/** Task a */
const MapTitles = OnlineCourse.map(
    course => `${course.title} (${course.rating})`
)
console.table(MapTitles)


/** Task b */
const ProgammingCourses = OnlineCourse.filter(
    course => course.category === "Progamming" && course.rating >= 4.5
)
console.table(ProgammingCourses)


/** Task c */
const firstCourse = OnlineCourse.find(
    course => course.students > 5000
)
console.table(firstCourse)



/** Case Study 4 */


interface Tikets {
    id: string;
    airline: string;
    destination: string;
    price: number;
    available: boolean;
}

const FlightTikets: Tikets[] = [
    {id: `1`, airline: `AirAsia`, destination: `Bangkok`, price: 300, available: true},
    {id: `2`, airline: `JapanAirlines`, destination: `Tokyo`, price: 1200, available: true},
    {id: `3`, airline: `Garuda`, destination: `Jakarta`, price: 450, available: false},
    {id: `4`, airline: `Singapore Airlines`, destination: `Singapore`, price: 350, available: true},
    {id: `5`, airline: `ANA`, destination: `Tokyo`, price: 800, available: true},
]

/** Task a */
const MapInto = FlightTikets.map(
    flight => `${flight.airline} - ${flight.destination} ($${flight.price})`
)
console.table(MapInto)


/** Task b */
const AvailableFlight = FlightTikets.filter(
    flight => flight.price < 500 && flight.available
)
console.table(AvailableFlight)


/** Task c */
const firstTokyoFlight = FlightTikets.find(
    flight => flight.destination === "Tokyo"
)
console.table(firstTokyoFlight)


/** Case Study 5 */


const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1500, discount: 10, inStock: true },
  { id: 2, name: "Shoes", category: "Fashion", price: 80, discount: 20, inStock: true },
  { id: 3, name: "Smartphone", category: "Electronics", price: 900, discount: 15, inStock: false },
  { id: 4, name: "Book", category: "Education", price: 40, discount: 0, inStock: true },
  { id: 5, name: "Headphones", category: "Electronics", price: 200, discount: 5, inStock: true }
];

/** Task a */
const mappedProducts = products.map(product => {
  const finalPrice = product.price - (product.price * product.discount / 100);
  return { name: product.name, finalPrice };
});
console.table(mappedProducts);

/** Task b */
const filteredProducts = products.filter(product => {
  const finalPrice = product.price - (product.price * product.discount / 100);
  return product.inStock && finalPrice > 100;
});
console.table(filteredProducts);

/** Task c */
const firstElectronics = products.find(product => product.category === "Electronics");
console.table(firstElectronics);
