
import {
    Column,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";

import { Producto } from "./Producto.js";

/**
 * Entidad TipoProducto.
 *
 * Representa la tabla "tipoproducto" del esquema "public"
 * en PostgreSQL.
 *
 * Cada tipo de producto puede estar asociado
 * a múltiples productos.
 */
@Entity({
    name: "tipoproducto",
    schema: "public",
})
@Unique("uq_tipoproducto_nombre", ["Nombre"])
export class TipoProducto {

    // Identificador único generado automáticamente por PostgreSQL.
    @PrimaryGeneratedColumn({
        name: "idtipoproducto",
        type: "integer",
    })
    IdTipoProducto!: number;

    // Nombre del tipo de producto.
    @Column({
        name: "nombre",
        type: "varchar",
        length: 40,
        nullable: false,
    })
    Nombre!: string;

    // Descripción del tipo de producto.
    @Column({
        name: "descripcion",
        type: "varchar",
        length: 200,
        nullable: true,
    })
    Descripcion!: string | null;

    // Relación: un tipo de producto puede tener varios productos.
    @OneToMany(
        () => Producto,
        (producto) => producto.TipoProducto,
    )
    Productos!: Producto[];
}
