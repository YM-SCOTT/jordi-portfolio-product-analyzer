
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn
} from "typeorm";

import { Cliente } from "./Cliente";
import { Producto } from "./Producto";

@Entity({ name: "ClienteProducto", schema: "public" })
export class ClienteProducto {

    @PrimaryGeneratedColumn({ name: "IdContrato", type: "integer" })
    IdContrato!: number;

    @Column({ name: "IdCliente", type: "integer" })
    IdCliente!: number;

    @Column({ name: "IdProducto", type: "integer" })
    IdProducto!: number;

    @Column({ name: "NumeroCuenta", type: "varchar", length: 16 })
    NumeroCuenta!: string;

    @Column({ name: "FechaApertura", type: "date" })
    FechaApertura!: string;

    @Column({ name: "MontoInicial", type: "decimal", precision: 14, scale: 2 })
    MontoInicial!: string;

    @Column({ name: "SaldoActual", type: "decimal", precision: 14, scale: 2 })
    SaldoActual!: string;

    @Column({ name: "Estado", type: "varchar", length: 10, default: "ACTIVO" })
    Estado!: string;

    @Column({ name: "FechaCierre", type: "date", nullable: true })
    FechaCierre!: string | null;

    @ManyToOne(() => Cliente, cliente => cliente.Contratos)
    @JoinColumn({ name: "IdCliente", referencedColumnName: "IdCliente" })
    Cliente!: Cliente;

    @ManyToOne(() => Producto, producto => producto.Contratos)
    @JoinColumn({ name: "IdProducto", referencedColumnName: "IdProducto" })
    Producto!: Producto;
}
