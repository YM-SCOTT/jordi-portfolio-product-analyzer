
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany
} from "typeorm";

import { Cliente } from "./Cliente";

// Representa la tabla Ciudad de PostgreSQL
@Entity({ name: "Ciudad", schema: "public" })
export class Ciudad {

    @PrimaryGeneratedColumn({
        name: "IdCiudad",
        type: "integer"
    })
    IdCiudad!: number;

    @Column({
        name: "Nombre",
        type: "varchar",
        length: 60
    })
    Nombre!: string;

    @Column({
        name: "Departamento",
        type: "varchar",
        length: 60
    })
    Departamento!: string;

    // Una ciudad puede tener varios clientes
    @OneToMany(() => Cliente, cliente => cliente.Ciudad)
    Clientes!: Cliente[];
}
