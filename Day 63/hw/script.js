/*1)მომხმარებელს შეაყვანინეთ ორი ინფორმაცია: მისი საყვარელი სპორტი და საყვარელი სპორტსმენი. მიღებული პასუხები შეინახეთ ცალკეულ ცვლადებში. String Concatenation-ის გამოყენებით შექმენით ორი განსხვავებული წინადადება, რომლებშიც ორივე ინფორმაცია იქნება გამოყენებული. კონსოლში გამოიტანეთ ორივე წინადადება. */

let sport = prompt("Enter your favorite sport:")
let sportsman = prompt("Enter your favorite sportsman:")

let sent1 = "My favorite sport is " + sport + " and my favorite sportsman is " + sportsman
let sent2 = "User's favorite sport is " + sport + " and their favorite sportsman in this sport is " + sportsman

console.log(sent1)
console.log(sent2)

/*2)შექმენით სამი ცვლადი და მიანიჭეთ მათ რიცხვითი მნიშვნელობები. გამოიყენეთ Increment და Decrement ოპერატორები, რათა პირველი ცვლადის მნიშვნელობა გაზარდოთ ორჯერ, მეორე შეამციროთ სამჯერ, ხოლო მესამე გაზარდოთ ერთხელ. შემდეგ გამოიყენეთ მათემატიკური მინიჭების ოპერატორები, რათა პირველი ცვლადის მნიშვნელობას დაუმატოთ მეორე ცვლადის მნიშვნელობა, ხოლო მესამე ცვლადის მნიშვნელობა გაამრავლოთ 2-ზე. საბოლოოდ, კონსოლში გამოიტანეთ სამივე ცვლადის განახლებული მნიშვნელობა.*/

let num1=25
let num2=3
let num3=12

num1 *= 2
num2 /= 3
num3 *= 1

let sum=num1+num2
num3 *= 2

console.log(num1)
console.log(num2)
console.log(num3)

/*3)მომხმარებელს შეაყვანინეთ ორი რიცხვი და შეინახეთ ისინი ცალკეულ ცვლადებში. შექმენით ახალი ცვლადი, რომელშიც შეინახავთ ამ ორი რიცხვის ჯამს. String Concatenation-ის გამოყენებით კონსოლში გამოიტანეთ წინადადება შემდეგი ფორმით: "პირველი რიცხვისა და მეორე რიცხვის ჯამია: [ჯამი]". შემდეგ შექმენით მსგავსი წინადადებები სხვაობისა და ნამრავლის გამოსატანად. */

let userNum1 = Number(prompt("Enter number 1:"))
let userNum2 = Number(prompt("Enter number 2:"))
let numSum = userNum1 + userNum2
let numProd = userNum1 * userNum2
let numSub = userNum1 - userNum2
console.log("პირველი რიცხვისა და მეორე რიცხვის ჯამია:", numSum)
console.log("პირველი რიცხვისა და მეორე რიცხვის სხვაობაა:", numSub)
console.log("პირველი რიცხვისა და მეორე რიცხვის ნამრავლია:", numProd)
