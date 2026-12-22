/*1)შექმენით ცვლადი balance და მიანიჭეთ მას მნიშვნელობა 250. გამოიყენეთ მათემატიკური მინიჭების ოპერატორები (+=, -=, *=, /=, %=), რათა თანმიმდევრულად შეცვალოთ ცვლადის მნიშვნელობა. ყოველი ოპერაციის შემდეგ კონსოლში გამოიტანეთ ცვლადის მიმდინარე მნიშვნელობა. დამატებით, შექმენით ორი რიცხვითი ცვლადი და შეასრულეთ მათზე შეკრების, გამოკლების, გამრავლებისა და გაყოფის ოპერაციები. */

let balance=250
balance += 1
console.log(balance)

balance -= 2
console.log(balance)

balance *= 3
console.log(balance)

balance /= 10
console.log(balance)

balance %= 4
console.log(balance)


const num1=10
const num2=20

console.log(num1 + num2)
console.log(num1 - num2)
console.log(num1 * num2)
console.log(num1 / num2)

/*2)მომხმარებელს შეაყვანინეთ სახელი, გვარი და ასაკი. მიღებული ინფორმაცია შეინახეთ ცალკეულ ცვლადებში. გამოიყენეთ String Concatenation რათა შექმნათ წინადადება შემდეგი ფორმით: "გამარჯობა, მე ვარ [სახელი] [გვარი] და ვარ [ასაკი] წლის." ორივე მეთოდით შექმნილი წინადადება გამოიტანეთ კონსოლში. დამატებით, შექმენით კიდევ ერთი წინადადება, რომელშიც მომხმარებლის სახელსა და გვარს გამოიყენებთ და მიუთითებთ, რომელი ქალაქიდან არის ის. */

let firstName=prompt("Enter your name:")
let surname=prompt("Enter your surname:")
let age=prompt("Enter your age:")

console.log("გამარჯობა, მე ვარ",firstName,surname + " და ვარ", age +" წლის" )

/*3)მომხმარებელს შეაყვანინეთ საყვარელი ფილმის სახელი, ჟანრი და გამოსვლის წელი. მიღებული ინფორმაცია შეინახეთ ცვლადებში. String Concatenation-ის გამოყენებით შექმენით წინადადება, რომელშიც სამივე ინფორმაცია იქნება გაერთიანებული. კონსოლში გამოიტანეთ მიღებული წინადადება. ბოლოს გამოიტანეთ ფილმის სახელის სიმბოლოების რაოდენობა და შეამოწმეთ, არის თუ არა ფილმის სახელი 5 სიმბოლოზე მეტი. */

let favMovie=prompt("Enter your favorite movie:")
let genre = prompt("Enter the genre of this movie:")
let year = prompt("Enter the year of release of this movie:")

console.log("ჩემი საყარელი ფილმია", favMovie,"ეს ფილმი არის",genre+"-ის ჟანრის","და ეს ფილმი გამოვიდა",year,"წელს")
console.log(favMovie.length)
console.log(favMovie.length>5)