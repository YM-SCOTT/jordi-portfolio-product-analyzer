
import dotenv from "dotenv";

dotenv.config();

// Validar que una variable de entorno exista
function required(name: string): string {
    const value = process.env[name];

    if (!value || !value.trim()) {
        throw new Error(`Missing environment variable: ${name}`);
    }

    return value.trim();
}

// Configuración centralizada del entorno
export const env = {
    NODE_ENV: process.env.NODE_ENV ?? "development",

    // Conexión PostgreSQL alojada en Supabase
    DATABASE_URL: required("DATABASE_URL"),

    // Puerto del backend
    PORT: Number(process.env.PORT ?? 3000)
};
