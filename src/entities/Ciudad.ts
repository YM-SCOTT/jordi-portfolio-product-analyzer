
import {
    Column,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
} from "typeorm";

import { Cliente } from "./Cliente.js";

/**
 * Entidad Ciudad.
 *
 * Representa la tabla "ciudad" del esquema "public"
 * en PostgreSQL.
 */
@Entity({
    name: "ciudad",
    schema: "public",
})
export class Ciudad {

    // Identificador único generado automáticamente por PostgreSQL.
    @PrimaryGeneratedColumn({
        name: "idciudad",
        type: "integer",
    })
    IdCiudad!: number;

    // Nombre de la ciudad.
    @Column({
        name: "nombre",
        type: "varchar",
        length: 60,
        nullable: false,
    })
    Nombre!: string;

    // Departamento al que pertenece la ciudad.
    @Column({
        name: "departamento",
        type: "varchar",
        length: 60,
        nullable: false,
    })
    Departamento!: string;

    // Relación: una ciudad puede estar asociada a varios clientes.
    @OneToMany(
        () => Cliente,
        (cliente) => cliente.Ciudad,
    )
    Clientes!: Cliente[];
}
