
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from "typeorm";

import { Cliente } from "./Cliente.js";
import { Producto } from "./Producto.js";

/**
 * Entidad ClienteProducto.
 *
 * Representa la tabla intermedia "clienteproducto"
 * del esquema "public" en PostgreSQL.
 *
 * Relaciona clientes con los productos financieros
 * que tienen contratados.
 */
@Entity({
    name: "clienteproducto",
    schema: "public",
})
@Unique("uq_clienteproducto_numerocuenta", ["NumeroCuenta"])
@Unique("uq_clienteproducto_cliente_producto", ["IdCliente", "IdProducto"])
export class ClienteProducto {

    // Identificador único del contrato.
    @PrimaryGeneratedColumn({
        name: "idcontrato",
        type: "integer",
    })
    IdContrato!: number;

    // Identificador del cliente asociado al contrato.
    @Column({
        name: "idcliente",
        type: "integer",
        nullable: false,
    })
    IdCliente!: number;

    // Identificador del producto contratado.
    @Column({
        name: "idproducto",
        type: "integer",
        nullable: false,
    })
    IdProducto!: number;

    // Número de cuenta asignado al contrato.
    @Column({
        name: "numerocuenta",
        type: "varchar",
        length: 16,
        nullable: false,
    })
    NumeroCuenta!: string;

    // Fecha de apertura del contrato.
    @Column({
        name: "fechaapertura",
        type: "date",
        nullable: false,
    })
    FechaApertura!: string;

    // Monto inicial del contrato.
    // Se utiliza string para preservar la precisión decimal.
    @Column({
        name: "montoinicial",
        type: "numeric",
        precision: 14,
        scale: 2,
        nullable: false,
    })
    MontoInicial!: string;

    // Saldo actual del contrato.
    @Column({
        name: "saldoactual",
        type: "numeric",
        precision: 14,
        scale: 2,
        nullable: false,
    })
    SaldoActual!: string;

    // Estado actual del contrato.
    @Column({
        name: "estado",
        type: "varchar",
        length: 10,
        default: "ACTIVO",
        nullable: false,
    })
    Estado!: string;

    // Fecha de cierre. Puede permanecer sin valor.
    @Column({
        name: "fechacierre",
        type: "date",
        nullable: true,
    })
    FechaCierre!: string | null;

    // Relación: muchos contratos pueden pertenecer a un cliente.
    @ManyToOne(
        () => Cliente,
        (cliente) => cliente.Contratos,
        {
            nullable: false,
        },
    )
    @JoinColumn({
        name: "idcliente",
        referencedColumnName: "IdCliente",
    })
    Cliente!: Cliente;

    // Relación: muchos contratos pueden utilizar un mismo producto.
    @ManyToOne(
        () => Producto,
        (producto) => producto.Contratos,
        {
            nullable: false,
        },
    )
    @JoinColumn({
        name: "idproducto",
        referencedColumnName: "IdProducto",
    })
    Producto!: Producto;
}

