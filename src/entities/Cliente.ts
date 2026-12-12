
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";

import { Ciudad } from "./Ciudad.js";
import { ClienteProducto } from "./ClienteProducto.js";

/**
 * Entidad Cliente.
 *
 * Representa la tabla "cliente" del esquema "public"
 * en PostgreSQL.
 */
@Entity({
    name: "cliente",
    schema: "public",
})
@Unique("uq_cliente_documento", ["TipoDocumento", "NumeroDocumento"])
@Unique("uq_cliente_email", ["Email"])
export class Cliente {

    // Identificador único generado automáticamente por PostgreSQL.
    @PrimaryGeneratedColumn({
        name: "idcliente",
        type: "integer",
    })
    IdCliente!: number;

    // Tipo de documento de identificación.
    @Column({
        name: "tipodocumento",
        type: "varchar",
        length: 10,
        default: "DPI",
        nullable: false,
    })
    TipoDocumento!: string;

    // Número del documento de identificación.
    @Column({
        name: "numerodocumento",
        type: "varchar",
        length: 20,
        nullable: false,
    })
    NumeroDocumento!: string;

    // Nombres del cliente.
    @Column({
        name: "nombres",
        type: "varchar",
        length: 80,
        nullable: false,
    })
    Nombres!: string;

    // Apellidos del cliente.
    @Column({
        name: "apellidos",
        type: "varchar",
        length: 80,
        nullable: false,
    })
    Apellidos!: string;

    // Fecha de nacimiento.
    @Column({
        name: "fechanacimiento",
        type: "date",
        nullable: false,
    })
    FechaNacimiento!: string;

    // Género registrado.
    @Column({
        name: "genero",
        type: "char",
        length: 1,
        nullable: false,
    })
    Genero!: string;

    // Correo electrónico.
    @Column({
        name: "email",
        type: "varchar",
        length: 120,
        nullable: false,
    })
    Email!: string;

    // Número telefónico.
    @Column({
        name: "telefono",
        type: "varchar",
        length: 15,
        nullable: false,
    })
    Telefono!: string;

    // Dirección de residencia.
    @Column({
        name: "direccion",
        type: "varchar",
        length: 150,
        nullable: false,
    })
    Direccion!: string;

    // Identificador de la ciudad de residencia.
    @Column({
        name: "idciudad",
        type: "integer",
        nullable: false,
    })
    IdCiudad!: number;

    // Ingreso mensual. PostgreSQL devuelve NUMERIC como string
    // para preservar la precisión decimal.
    @Column({
        name: "ingresomensual",
        type: "numeric",
        precision: 12,
        scale: 2,
        nullable: false,
    })
    IngresoMensual!: string;

    // Fecha de registro del cliente.
    @Column({
        name: "fecharegistro",
        type: "date",
        nullable: false,
    })
    FechaRegistro!: string;

    // Estado actual del cliente.
    @Column({
        name: "estado",
        type: "varchar",
        length: 10,
        default: "ACTIVO",
        nullable: false,
    })
    Estado!: string;

    // Relación: muchos clientes pueden pertenecer a una ciudad.
    @ManyToOne(
        () => Ciudad,
        (ciudad) => ciudad.Clientes,
        {
            nullable: false,
        },
    )
    @JoinColumn({
        name: "idciudad",
        referencedColumnName: "IdCiudad",
        foreignKeyConstraintName: "fk_cliente_ciudad",
    })
    Ciudad!: Ciudad;

    // Relación: un cliente puede tener varios contratos.
    @OneToMany(
        () => ClienteProducto,
        (contrato) => contrato.Cliente,
    )
    Contratos!: ClienteProducto[];
}
