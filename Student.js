export class Student {
  #isEnrolled = true;
  #name;
  #age;
  #grade;

  constructor(name, age, grade) {
    this.#name = name;
    this.#age = age;
    this.#grade = grade;
  }

  get name() { return this.#name; }
  set name(value) { this.#name = value; }

  get age() { return this.#age; }
  set age(value) { this.#age = value; }

  get grade() { return this.#grade; }
  set grade(value) { this.#grade = value; }

  show() {
    console.log(`Имя: ${this.#name}, Возраст: ${this.#age}, Класс: ${this.#grade}, Зачислен: ${this.#isEnrolled}`);
  }

  delete() {
    this.#name = null;
    this.#age = null;
    this.#grade = null;
    this.#isEnrolled = false; 
  }

  copy() {
    return Student.clone(this);
  }

  static clone(student) {
    return new Student(student.name, student.age, student.grade);
  }

  #graduate() {
    this.#isEnrolled = false;
  }

  graduate() {
    this.#graduate();
  }
}
