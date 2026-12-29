/*
 * У масиві flights — рейси однієї поїздки. Треба показати маршрут і порахувати,
 * скільки коштує вся поїздка.
 * 1. Опиши тип Flight з полями id, from і to (рядки) і price (число).
 * 2. Вкажи для flights тип масиву рейсів.
 * 3. Методом map збери маршрут: масив рядків у форматі "FROM → TO".
 *    Виведи його в консоль.
 * 4. Методом reduce порахуй суму цін усіх рейсів і виведи рядок
 *    "Total: SUM EUR".
 * У колбеках не пиши типи параметрів: TypeScript візьме їх з типу масиву.
 */

type Flight = {
  id: string;
  from: string;
  to: string;
  price: number;
};

const flights: Flight[] = [
  { id: "fl101", from: "Warsaw", to: "Lisbon", price: 140 },
  { id: "fl102", from: "Lisbon", to: "Madrid", price: 65 },
  { id: "fl103", from: "Madrid", to: "Rome", price: 90 },
  { id: "fl104", from: "Rome", to: "Warsaw", price: 120 },
];

const route = flights.map(({ from, to }) => `${from} → ${to}`);
console.log(route);
const total = flights.reduce((sum, flight) => sum + flight.price, 0);
console.log(`Total: ${total} EUR`);
