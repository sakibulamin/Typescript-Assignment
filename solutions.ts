                                    //solutions-1

function filterEvenNumbers(numbers: number[]): number[] {

    return numbers.filter((num) => num % 2 === 0);
}

// console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

                                    //solutions-2

function reverseString(text: string): string {
    return text.split('').reverse().join('');
};
// console.log(reverseString("typescript"));

                                    // solutions-3

type StringOrNumber = string | number;
function checkType(value: StringOrNumber): string {
    if (typeof value === 'string') {
        return "String";
    }
    else {
        return "Number"
    }

}

// console.log(checkType("Hello"));
// console.log(checkType(42));


                                    //solutions-4

type User = {
    id: number,
    name: string,
    age: number
};
const user: User = { id: 1, name: "John Doe", age: 21 };

function getProperty<T>(obj: T, key: keyof T) {
    return obj[key];
}

const result = getProperty(user, 'name');
// console.log(result)

                                    //solutions-5

interface MyBook {
    title: string,
    author: string,
    publishedYear: number
};
const myBook:MyBook= { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };



function toggleReadStatus(Book: MyBook): MyBook & { isRead: boolean }{
    return{
        ...Book,
        isRead:true,
    }
};

// console.log(toggleReadStatus(myBook));

                                    //solutions-6

class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name,
            this.age = age
    }
}

class Student extends Person {

    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age),
            this.grade = grade
    }

    getDetails() {
       return console.log(`"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}"`)
    }

}
const student = new Student("Alice", 20, "A");
student.getDetails();

                                    //solutions-7

function getIntersection(arr1: number[], arr2: number[]): number[] {
    const set=new Set(arr2);
    return arr1.filter((num) => set.has(num));

}
// console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));