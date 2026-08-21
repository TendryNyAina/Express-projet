import { Student } from "../model/model";

export class StudentRepository {
    private students: Student[] = [];

    findAll(): Student[] {
        return this.students;
    }

    findById(id: number): Student | undefined {
        return this.students.find((s) => s.id === id);
    }

    create(student: Student): Student {
        this.students.push(student);
        return student;
    }

    update(id: number, data: Partial<Student>): Student | undefined {
        const student = this.findById(id);
        if (student) Object.assign(student, data);
        return student;
    }

    delete(id: number): boolean {
        const before = this.students.length;
        this.students = this.students.filter((s) => s.id !== id);
        return this.students.length < before;
    }
}