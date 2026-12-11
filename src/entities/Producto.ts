
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    JoinColumn
} from "typeorm";

import { TipoProducto } from "./TipoProducto";
import { ClienteProducto } from "./ClienteProducto";

@Entity({ name: "Producto", schema: "public" })
export class Producto {

    @PrimaryGeneratedColumn({ name: "IdProducto", type: "integer" })
    IdProducto!: number;

    @Column({ name: "Codigo", type: "char", length: 6, unique: true })
    Codigo!: string;

    @Column({ name: "Nombre", type: "varchar", length: 80 })
    Nombre!: string;

    @Column({ name: "IdTipoProducto", type: "integer" })
    IdTipoProducto!: number;

    @Column({
        name: "Descripcion",
        type: "varchar",
        length: 250,
        nullable: true
    })
    Descripcion!: string | null;

    @Column({ name: "Moneda", type: "char", length: 3, default: "USD" })
    Moneda!: string;

    @Column({ name: "TasaInteresAnual", type: "decimal", precision: 5, scale: 2, default: 0 })
    TasaInteresAnual!: string;

    @Column({ name: "CuotaManejo", type: "decimal", precision: 10, scale: 2, default: 0 })
    CuotaManejo!: string;

    @Column({ name: "MontoMinimo", type: "decimal", precision: 14, scale: 2, default: 0 })
    MontoMinimo!: string;

    @Column({ name: "PlazoMaxMeses", type: "integer", nullable: true })
    PlazoMaxMeses!: number | null;

    @Column({ name: "Estado", type: "varchar", length: 10, default: "ACTIVO" })
    Estado!: string;

    @Column({ name: "FechaLanzamiento", type: "date" })
    FechaLanzamiento!: string;

    @ManyToOne(() => TipoProducto, tipo => tipo.Productos)
    @JoinColumn({ name: "IdTipoProducto", referencedColumnName: "IdTipoProducto" })
    TipoProducto!: TipoProducto;

    @OneToMany(() => ClienteProducto, contrato => contrato.Producto)
    Contratos!: ClienteProducto[];
}
