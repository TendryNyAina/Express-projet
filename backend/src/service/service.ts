import { Student } from "../model/model";
import { StudentRepository } from "../repository/repository";

export class StudentService {
    private repository = new StudentRepository();

    getAll(): Student[] {
        return this.repository.findAll();
    }

    getById(id: number): Student {
        const student = this.repository.findById(id);
        if (!student) throw new Error("Student not found");
        return student;
    }

    create(data: Student): Student {
        return this.repository.create(data);
    }

    update(id: number, data: Partial<Student>): Student {
        const student = this.repository.update(id, data);
        if (!student) throw new Error("Student not found");
        return student;
    }

    delete(id: number): void {
        const deleted = this.repository.delete(id);
        if (!deleted) throw new Error("Student not found");
    }
}