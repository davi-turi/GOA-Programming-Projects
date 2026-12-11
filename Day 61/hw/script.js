/*1.შექმენით პროგრამა, რომელიც მომხმარებელს შეაყვანინებს სახელსა და გვარს. სახელი გადაიყვანეთ მთლიანად დიდ ასოებში, გვარი მთლიანად პატარა ასოებში, შემდეგ გააერთიანეთ ისინი ერთ წინადადებაში და კონსოლში გამოიტანეთ მიღებული ტექსტი და მისი სიგრძე.*/

let yourName = prompt("Enter your name");
let yourSurname = prompt("Enter your surname");

yourName = yourName.toUpperCase();
yourSurname = yourSurname.toLowerCase();

let result = yourName + " " + yourSurname

console.log(result)
console.log(result.length)

/*2.მომხმარებელს შეაყვანინეთ ნებისმიერი წინადადება. კონსოლში გამოიტანეთ თავდაპირველი წინადადება, ზედმეტი გამოტოვებებისგან გაწმენდილი წინადადება, დიდი და პატარა ასოებით დაწერილი ვერსიები. ასევე შეამოწმეთ, იწყება თუ არა წინადადება სიტყვით "Hello" და მთავრდება თუ არა წერტილით ".". */

let sentence = prompt("Enter Sentence:")
console.log(sentence)
console.log(sentence.trim())
console.log(sentence.toUpperCase())
console.log(sentence.toLowerCase())
console.log(sentence.startsWith("Hello"))
console.log(sentence.endsWith("."))

/*3.შექმენით სამი ცვლადი და მიანიჭეთ მათ შემდეგი მნიშვნელობები: 17.85, 24.32 და 9.76. კონსოლში გამოიტანეთ ამ რიცხვების ჯამი, საშუალო არითმეტიკული, თითოეული რიცხვის უახლოეს მთელ რიცხვამდე დამრგვალებული მნიშვნელობა, ასევე იპოვეთ მათ შორის ყველაზე დიდი და ყველაზე პატარა რიცხვი.*/

const num1 = 17.85
const num2 = 24.32
const num3 = 9.76
console.log(num1 + num2 + num3)
console.log((num1+num2+num3) / 3)
console.log(Math.round(num1))
console.log(Math.round(num2))
console.log(Math.round(num3))
console.log(Math.min(num1, num2, num3))
console.log(Math.max(num1, num2, num3))


/*4. მომხმარებელს შეაყვანინეთ ორი სხვადასხვა რიცხვი და შეინახეთ ისინი ცვლადებში. კონსოლში გამოიტანეთ ამ რიცხვების ჯამი, სხვაობა და ნამრავლი. ასევე იპოვეთ პირველი რიცხვის კვადრატი, მეორე რიცხვის კუბი და ორივე რიცხვის აბსოლუტური მნიშვნელობა. */

let num = Number(prompt("Enter number:"))
let num_2 = Number(prompt("Enter next number:"))
console.log(num + num_2)
console.log(num - num_2)
console.log(num * num_2)
console.log(Math.sqrt(num))
console.log(Math.cbrt(num_2))
console.log(Math.abs(num))
console.log(Math.abs(num_2))

/*5.შექმენით ცვლადი და მიანიჭეთ მას მნიშვნელობა 45.78. კონსოლში გამოიტანეთ ამ რიცხვის დამრგვალებული მნიშვნელობები Math.round(), Math.ceil(), Math.floor() და Math.trunc() მეთოდების გამოყენებით. თითოეული შედეგი ცალ-ცალკე დაბეჭდეთ.*/

const number = 45.78
console.log(Math.round(number))
console.log(Math.ceil(number))
console.log(Math.floor(number))
console.log(Math.trunc(number))

/*6.მომხმარებელს შეაყვანინეთ ერთი რიცხვი და შეინახეთ ცვლადში. იპოვეთ ამ რიცხვის კვადრატული და კუბური ფესვები, კვადრატი და კუბი. მიღებული კვადრატული ფესვი დაამრგვალეთ უახლოეს მთელ რიცხვამდე და დაბეჭდეთ ყველა შედეგი კონსოლში. */

let Num = Number(prompt("Enter number:"))
console.log(Math.sqrt(Num))
console.log(Math.cbrt(Num))
console.log(Math.round(Math.sqrt(Num)))

/*7.შექმენით სამი ცვლადი და თითოეულში შეინახეთ შემთხვევითი მთელი რიცხვი. პირველი რიცხვი დააგენერირეთ 0-დან 10-მდე, მეორე 0-დან 50-მდე, ხოლო მესამე 0-დან 200-მდე შუალედში. კონსოლში გამოიტანეთ სამივე რიცხვი, მათი ჯამი და ნამრავლი.*/

let ranNum = Math.random()*10
let ranNum2 = Math.random()*50
let ranNum3 = Math.random()*200
console.log(ranNum) 
console.log(ranNum2) 
console.log(ranNum3)
console.log(ranNum + ranNum2 + ranNum3)
console.log(ranNum * ranNum2 * ranNum3) 

/*8.შექმენით ექვსი ცვლადი და მიანიჭეთ მათ შემდეგი მნიშვნელობები: 15, 23.5, 100, -7, 0.5 და 42. თითოეულ ცვლადზე გამოიყენეთ Number.isInteger() მეთოდი და კონსოლში გამოიტანეთ, აბრუნებს თუ არა თითოეული მათგანი true-ს ან false-ს. */

const digit1 = 15
const digit2 = 23.5
const digit3 = 100
const digit4 = -7
const digit5 = 0.5
const digit6 = 42

console.log(Number.isInteger(digit1))
console.log(Number.isInteger(digit2))
console.log(Number.isInteger(digit3))
console.log(Number.isInteger(digit4))
console.log(Number.isInteger(digit5))
console.log(Number.isInteger(digit6))

/*9.მომხმარებელს შეაყვანინეთ სამი სხვადასხვა რიცხვი და შეინახეთ ისინი ცვლადებში. კონსოლში გამოიტანეთ ამ სამ რიცხვის ჯამი და საშუალო არითმეტიკული. დამატებით იპოვეთ პირველი რიცხვის კვადრატული ფესვი, მეორე რიცხვის კუბური ფესვი და მესამე რიცხვის აბსოლუტური მნიშვნელობა. */

let entNum1 = Number(prompt("Enter Number1:"))
let entNum2 = Number(prompt("Enter Number2:"))
let entNum3 = Number(prompt("Enter Number3:"))

console.log(entNum1 + entNum2 + entNum3)
console.log((entNum1+entNum2+ent3) / 3)
console.log(Math.sqrt(entNum1))
console.log(Math.cbrt(entNum2))
console.log(Math.abs(entNum3))
