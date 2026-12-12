
import dotenv from "dotenv";

dotenv.config();

/**
 * Obtiene una variable de entorno obligatoria.
 * Lanza un error si no existe o está vacía.
 */
function required(name: string): string {
    const value = process.env[name]?.trim();

    if (!value) {
        throw new Error(
            `Missing or empty environment variable: ${name}`,
        );
    }

    return value;
}

/**
 * Obtiene y valida el puerto del servidor.
 */
function getPort(): number {
    const rawPort = process.env.PORT?.trim() ?? "3000";
    const port = Number(rawPort);

    if (
        !Number.isInteger(port) ||
        port < 1 ||
        port > 65535
    ) {
        throw new Error(
            `Invalid PORT value: "${rawPort}". Expected an integer between 1 and 65535.`,
        );
    }

    return port;
}

/**
 * Valida el entorno de ejecución.
 */
function getNodeEnv(): "development" | "production" | "test" {
    const value = process.env.NODE_ENV?.trim() ?? "development";

    const allowedEnvironments = [
        "development",
        "production",
        "test",
    ] as const;

    if (
        !allowedEnvironments.includes(
            value as (typeof allowedEnvironments)[number],
        )
    ) {
        throw new Error(
            `Invalid NODE_ENV value: "${value}". Expected development, production or test.`,
        );
    }

    return value as (typeof allowedEnvironments)[number];
}

/**
 * Configuración centralizada de variables de entorno.
 */
export const env = {
    NODE_ENV: getNodeEnv(),

    // Conexión PostgreSQL alojada en Supabase.
    DATABASE_URL: required("DATABASE_URL"),

    // Puerto HTTP del backend.
    PORT: getPort(),
};
