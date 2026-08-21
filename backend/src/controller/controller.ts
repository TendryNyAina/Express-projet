import { Request, Response } from "express";
import { StudentService } from "../service/service";

export class StudentController {
    private service = new StudentService();

    getAll(req: Request, res: Response) {
        res.status(200).send(this.service.getAll());
    }

    getById(req: Request, res: Response) {
        try {
            const student = this.service.getById(Number(req.params.id));
            res.status(200).send(student);
        } catch {
            res.status(404).send({ message: "Étudiant non trouvé" });
        }
    }

    create(req: Request, res: Response) {
        const student = this.service.create(req.body);
        res.status(201).send(student);
    }

    update(req: Request, res: Response) {
        try {
            const student = this.service.update(Number(req.params.id), req.body);
            res.status(200).send(student);
        } catch {
            res.status(404).send({ message: "Étudiant non trouvé" });
        }
    }

    delete(req: Request, res: Response) {
        try {
            this.service.delete(Number(req.params.id));
            res.status(200).send({ message: "Étudiant supprimé" });
        } catch {
            res.status(404).send({ message: "Étudiant non trouvé" });
        }
    }
}