
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany
} from "typeorm";

import { Producto } from "./Producto";

@Entity({ name: "TipoProducto", schema: "public" })
export class TipoProducto {

    @PrimaryGeneratedColumn({ name: "IdTipoProducto", type: "integer" })
    IdTipoProducto!: number;

    @Column({ name: "Nombre", type: "varchar", length: 40 })
    Nombre!: string;

    @Column({
        name: "Descripcion",
        type: "varchar",
        length: 200,
        nullable: true
    })
    Descripcion!: string | null;

    @OneToMany(() => Producto, producto => producto.TipoProducto)
    Productos!: Producto[];
}
