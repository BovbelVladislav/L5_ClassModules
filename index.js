import { GraduateStudent } from './GraduateStudent.js';

const grad1 = new GraduateStudent("Ирина", 25, "магистратура", "Искусственный интеллект");
const grad2 = new GraduateStudent("Олег", 27, "аспирантура", "Квантовые вычисления");

const students = [grad1, grad2];

students.forEach(student => student.show());
