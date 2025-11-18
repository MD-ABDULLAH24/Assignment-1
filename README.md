1:typeof হলো একটি operator, যা কোনো ভ্যালুর type স্ট্রিং হিসেবে রিটার্ন করে।


2:
1.Union Type
Union Types আমাদের একাধিক টাইপের মধ্যে  নির্বাচন করতে দেয়। মানে একটি ভ্যারিয়েবল একাধিক টাইপের মান ধারন করতে পারে। এটি | এই চিহ্ন দিয়ে দুটি বা তার বেশি টাইপকে একত্রিত করা হয়।

Example: 

let value: string | number;

value = "Hello";  
value = 42;        
value = true;  

2. Intersection Types 
Intersection Types আমাদের একাধিক টাইপকে একত্রিত করতে দেয়। মানে একটি ভ্যারিয়েবল একাধিক টাইপের সমস্ত বৈশিষ্ট্য ধারণ করতে পারে। এইটা & চিহ্ন দিয়ে বিভিন্ন টাইপকে একত্রিত করা হয়।

Example: 

interface Employee {
  id: number;
  department: string;
}

interface Manager {
  level: string;
  teamSize: number;
}

type ManagerWithEmployee = Employee & Manager;

const manager: ManagerWithEmployee = {
  id: 101,
  department: "HR",
  level: "Senior",
  teamSize: 10,
};
