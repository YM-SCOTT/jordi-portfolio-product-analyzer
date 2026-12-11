
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    JoinColumn
} from "typeorm";

import { Ciudad } from "./Ciudad";
import { ClienteProducto } from "./ClienteProducto";

@Entity({ name: "Cliente", schema: "public" })
export class Cliente {

    @PrimaryGeneratedColumn({ name: "IdCliente", type: "integer" })
    IdCliente!: number;

    @Column({ name: "TipoDocumento", type: "varchar", length: 10, default: "DPI" })
    TipoDocumento!: string;

    @Column({ name: "NumeroDocumento", type: "varchar", length: 20 })
    NumeroDocumento!: string;

    @Column({ name: "Nombres", type: "varchar", length: 80 })
    Nombres!: string;

    @Column({ name: "Apellidos", type: "varchar", length: 80 })
    Apellidos!: string;

    @Column({ name: "FechaNacimiento", type: "date" })
    FechaNacimiento!: string;

    @Column({ name: "Genero", type: "char", length: 1 })
    Genero!: string;

    @Column({ name: "Email", type: "varchar", length: 120 })
    Email!: string;

    @Column({ name: "Telefono", type: "varchar", length: 15 })
    Telefono!: string;

    @Column({ name: "Direccion", type: "varchar", length: 150 })
    Direccion!: string;

    @Column({ name: "IdCiudad", type: "integer" })
    IdCiudad!: number;

    @Column({ name: "IngresoMensual", type: "decimal", precision: 12, scale: 2 })
    IngresoMensual!: string;

    @Column({ name: "FechaRegistro", type: "date" })
    FechaRegistro!: string;

    @Column({ name: "Estado", type: "varchar", length: 10, default: "ACTIVO" })
    Estado!: string;

    @ManyToOne(() => Ciudad, ciudad => ciudad.Clientes)
    @JoinColumn({ name: "IdCiudad", referencedColumnName: "IdCiudad" })
    Ciudad!: Ciudad;

    @OneToMany(() => ClienteProducto, contrato => contrato.Cliente)
    Contratos!: ClienteProducto[];
}
