
import "reflect-metadata";

import { DataSource } from "typeorm";

import { env } from "./env.js";

import { Ciudad } from "../entities/Ciudad.js";
import { Cliente } from "../entities/Cliente.js";
import { ClienteProducto } from "../entities/ClienteProducto.js";
import { Producto } from "../entities/Producto.js";
import { TipoProducto } from "../entities/TipoProducto.js";

/**
 * Configuración central de TypeORM.
 *
 * Establece la conexión del backend con PostgreSQL
 * alojado en Supabase.
 *
 * La estructura de la base de datos es administrada
 * externamente, por lo que TypeORM no debe modificarla.
 */
export const AppDataSource = new DataSource({

    // Motor de base de datos.
    type: "postgres",

    // Cadena de conexión obtenida desde las variables de entorno.
    url: env.DATABASE_URL,

    // Esquema de PostgreSQL.
    schema: "public",

    // Entidades registradas en TypeORM.
    entities: [
        Ciudad,
        Cliente,
        ClienteProducto,
        Producto,
        TipoProducto,
    ],

    // Protección de la estructura de la base de datos.
    synchronize: false,
    migrationsRun: false,
    dropSchema: false,

    // Registro de eventos y errores.
    logging: env.NODE_ENV === "development"
        ? ["error", "warn"]
        : ["error"],

    // Conexión cifrada con Supabase.
    ssl: {
        rejectUnauthorized: false,
    },

    // Configuración del pool de conexiones.
    extra: {
        max: 5,
        min: 0,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 15000,
    },

    // Identificador de la aplicación.
    applicationName: "JordiPortfolioProductAnalyzer",
});
