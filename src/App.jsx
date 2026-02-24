import { useState } from "react";
import "./App.css";

function App() {
  const principles = [
    {
      title: "Encapsulation",
      definition:
        "Encapsulation is the concept of hiding internal data and restricting direct access to it. Data should be accessed through methods.",
      code: `class User:
    def __init__(self, name):
        self.__name = name

    def get_name(self):
        return self.__name

user = User("Ali")
print(user.get_name())`,
    },
    {
      title: "Abstraction",
      definition:
        "Abstraction hides complex implementation details and shows only the essential features of an object.",
      code: `from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Rectangle(Shape):
    def area(self):
        return 5 * 3`,
    },
    {
      title: "Inheritance",
      definition:
        "Inheritance allows one class to reuse properties and methods of another class.",
      code: `class Animal:
    def speak(self):
        print("Sound")

class Dog(Animal):
    def speak(self):
        print("Bark")

dog = Dog()
dog.speak()`,
    },
    {
      title: "Polymorphism",
      definition:
        "Polymorphism allows different classes to use the same method name but behave differently.",
      code: `class Bird:
    def sound(self):
        return "Chirp"

class Cat:
    def sound(self):
        return "Meow"

for animal in [Bird(), Cat()]:
    print(animal.sound())`,
    },
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="container">
      <header className="header">
        <h1>Object-Oriented Programming (OOP)</h1>
      </header>

      <div className="tabs">
        {principles.map((item, index) => (
          <button
            key={index}
            className={activeTab === index ? "active" : ""}
            onClick={() => setActiveTab(index)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="content">
        <h2>{principles[activeTab].title}</h2>
        <p>{principles[activeTab].definition}</p>

        <pre>
          <code>{principles[activeTab].code}</code>
        </pre>
      </div>

      <footer className="footer">
        <p>rol op is boss</p>
        <p>Developed by Adriano Van Neel, kliphard is weer hard - 2026</p>
      </footer>
    </div>
  );
}

export default App;


