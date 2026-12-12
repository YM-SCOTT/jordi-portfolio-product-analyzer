
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";

import { TipoProducto } from "./TipoProducto.js";
import { ClienteProducto } from "./ClienteProducto.js";

/**
 * Entidad Producto.
 *
 * Representa la tabla "producto" del esquema "public"
 * en PostgreSQL.
 *
 * Cada producto pertenece a un tipo de producto y
 * puede estar asociado a múltiples contratos.
 */
@Entity({
    name: "producto",
    schema: "public",
})
@Unique("uq_producto_codigo", ["Codigo"])
export class Producto {

    // Identificador único generado automáticamente por PostgreSQL.
    @PrimaryGeneratedColumn({
        name: "idproducto",
        type: "integer",
    })
    IdProducto!: number;

    // Código único del producto.
// Código único del producto.
    @Column({
        name: "codigo",
        type: "char",
        length: 6,
        nullable: false,
    })
    Codigo!: string;

    // Nombre comercial del producto.
    @Column({
        name: "nombre",
        type: "varchar",
        length: 80,
        nullable: false,
    })
    Nombre!: string;

    // Identificador del tipo de producto.
    @Column({
        name: "idtipoproducto",
        type: "integer",
        nullable: false,
    })
    IdTipoProducto!: number;

    // Descripción del producto.
    @Column({
        name: "descripcion",
        type: "varchar",
        length: 250,
        nullable: true,
    })
    Descripcion!: string | null;

    // Moneda utilizada por el producto.
    @Column({
        name: "moneda",
        type: "char",
        length: 3,
        default: "USD",
        nullable: false,
    })
    Moneda!: string;

    // Tasa de interés anual.
    @Column({
        name: "tasainteresanual",
        type: "numeric",
        precision: 5,
        scale: 2,
        default: 0,
        nullable: false,
    })
    TasaInteresAnual!: string;

    // Cuota de manejo del producto.
    @Column({
        name: "cuotamanejo",
        type: "numeric",
        precision: 10,
        scale: 2,
        default: 0,
        nullable: false,
    })
    CuotaManejo!: string;

    // Monto mínimo requerido.
    @Column({
        name: "montominimo",
        type: "numeric",
        precision: 14,
        scale: 2,
        default: 0,
        nullable: false,
    })
    MontoMinimo!: string;

    // Plazo máximo expresado en meses.
    @Column({
        name: "plazomaxmeses",
        type: "integer",
        nullable: true,
    })
    PlazoMaxMeses!: number | null;

    // Estado actual del producto.
    @Column({
        name: "estado",
        type: "varchar",
        length: 10,
        default: "ACTIVO",
        nullable: false,
    })
    Estado!: string;

    // Fecha de lanzamiento del producto.
    @Column({
        name: "fechalanzamiento",
        type: "date",
        nullable: false,
    })
    FechaLanzamiento!: string;

    // Relación: muchos productos pueden pertenecer a un tipo.
    @ManyToOne(
        () => TipoProducto,
        (tipo) => tipo.Productos,
        {
            nullable: false,
        },
    )
    @JoinColumn({
        name: "idtipoproducto",
        referencedColumnName: "IdTipoProducto",
    })
    TipoProducto!: TipoProducto;

    // Relación: un producto puede estar asociado a varios contratos.
    @OneToMany(
        () => ClienteProducto,
        (contrato) => contrato.Producto,
    )
    Contratos!: ClienteProducto[];
}
