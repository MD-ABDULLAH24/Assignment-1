function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
}

function getLength(value: string | any[]) {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

type BookItem = {
  title: string;
  rating: number;
};

function filterByRating(items: BookItem[]): BookItem[] {
  return items.filter((item) => item.rating >= 4);
}

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(value: User[]): User[] {
  return value.filter((user) => user.isActive);
}

const users: User[] = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book) {
  return `Title: ${book.title}, Author: ${book.author}, Published: ${
    book.publishedYear
  }, Available: ${book.isAvailable ? "Yes" : "No"}`;
}

type ValueT = string | number;

const getUniqueValues = (arr1: ValueT[], arr2: ValueT[]): ValueT[] => {
  const result: ValueT[] = [];

  const exists = (value: ValueT): boolean => {
    for (let i = 0; i < result.length; i++) {
      if (result[i] === value) return true;
    }
    return false;
  };

  for (let i = 0; i < arr1.length; i++) {
    const value = arr1[i] as ValueT;
    if (!exists(value)) {
      result[result.length] = value;
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    const value = arr2[i] as ValueT;
    if (!exists(value)) {
      result[result.length] = value;
    }
  }

  return result;
};

type MyProduct = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(product: MyProduct[]): number {
  return product.reduce((acc, item) => {
    const totalPrice = item.price * item.quantity;
    const discount = item.discount ? (totalPrice * item.discount) / 100 : 0;
    return acc + (totalPrice - discount);
  }, 0);
}
