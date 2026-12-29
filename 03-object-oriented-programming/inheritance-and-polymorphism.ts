// 03-object-oriented-programming/inheritance-and-polymorphism.ts

// 1. Inheritance
class Animal {
    constructor(protected name: string) {}

    speak(): string {
        return `${this.name} makes a sound.`;
    }
}

class Dog extends Animal {
    constructor(
        name: string,
        private breed: string,
    ) {
        super(name); // must run before 'this' is used
    }

    // 'override' makes the compiler check that the parent has this method
    override speak(): string {
        return `${this.name} the ${this.breed} barks.`;
    }
}

class Cat extends Animal {
    override speak(): string {
        // 'super' calls the parent's version
        return `${super.speak()} It is a meow.`;
    }
}

// 2. Polymorphism
// The same call does the right thing for each object.
const animals: Animal[] = [new Animal("Something"), new Dog("Rex", "beagle"), new Cat("Misty")];

for (const animal of animals) {
    console.log(animal.speak());
}

// 3. Abstract classes
// They cannot be created directly. Subclasses must fill in the abstract members.
abstract class Shape {
    abstract readonly kind: string;
    abstract area(): number;

    describe(): string {
        return `${this.kind} with area ${this.area().toFixed(2)}`;
    }
}

class Circle extends Shape {
    readonly kind = "circle";

    constructor(private radius: number) {
        super();
    }

    area(): number {
        return Math.PI * this.radius ** 2;
    }
}

class Square extends Shape {
    readonly kind = "square";

    constructor(private side: number) {
        super();
    }

    area(): number {
        return this.side ** 2;
    }
}

// const shape = new Shape(); // Error: Cannot create an instance of an abstract class.
const shapes: Shape[] = [new Circle(2), new Square(3)];

for (const shape of shapes) {
    console.log(shape.describe());
}

// 4. instanceof checks the class while the program runs
console.log("is a Circle:", shapes[0] instanceof Circle, "is a Shape:", shapes[0] instanceof Shape);

// 5. Composition
// "Has a" is often simpler than "is a": the car uses an engine instead of
// inheriting from one.
interface Engine {
    start(): string;
}

class ElectricEngine implements Engine {
    start(): string {
        return "Silent start.";
    }
}

class PetrolEngine implements Engine {
    start(): string {
        return "Vroom!";
    }
}

class Car {
    constructor(private engine: Engine) {}

    drive(): string {
        return `${this.engine.start()} Driving.`;
    }
}

console.log(new Car(new ElectricEngine()).drive());
console.log(new Car(new PetrolEngine()).drive());
