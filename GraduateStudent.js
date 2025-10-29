import { Student } from './Student.js';

export class GraduateStudent extends Student {
  #thesisTopic;

  constructor(name, age, grade, thesisTopic) {
    super(name, age, grade);
    this.#thesisTopic = thesisTopic;
  }

  get thesisTopic() {
    return this.#thesisTopic;
  }
  set thesisTopic(value) {
    this.#thesisTopic = value;
  }

  show() {
    console.log(
      `Имя: ${this.name}, Возраст: ${this.age}, Класс: ${this.grade}, Тема диссертации: ${this.#thesisTopic}`
    );
  }

  delete() {
    super.delete();
    this.#thesisTopic = null;
  }

  copy() {
    return GraduateStudent.clone(this);
  }

  static clone(gradStudent) {
    return new GraduateStudent(
      gradStudent.name,
      gradStudent.age,
      gradStudent.grade,
      gradStudent.thesisTopic
    );
  }
}
