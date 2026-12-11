# jordi-portfolio-product-analyzer

Backend orientado a objetos (POO) en **TypeScript** con **TypeORM** y **PostgreSQL (Supabase)** para cálculo financiero de cuotas, resúmenes de cartera, perfilamiento comparativo de clientes, comparación de productos mediante **Gemini API** (vía **OpenCode**) y exportación estructurada en **CSV / XML** para **Power BI**.

## Funcionalidades Principales

1. **Conexión a PostgreSQL (Supabase) con TypeORM:** Mapeo de entidades (`Ciudad`, `TipoProducto`, `Producto`, `Cliente`, `ClienteProducto`) mediante clases orientadas a objetos sin dependencia de vistas, funciones ni procedimientos almacenados en base de datos.
2. **Calculadora de cuota estimada de préstamo:** Cálculo de amortización mensual según monto, tasa de interés anual y plazo máximo del producto.
3. **Resúmenes de cartera por ubicación:** Agregación de clientes, contratos vigentes y saldos por departamento y ciudad.
4. **Resúmenes de cartera por producto y moneda:** Consolidación de saldos, montos iniciales y distribución por tipo de producto (`Cuenta`, `Tarjeta`, `Prestamo`, `Inversion`, `Seguro`) y moneda (`USD`, `GTQ`, `EUR`).
5. **Perfilamiento comparativo en TypeScript:** Evaluación determinista de elegibilidad, capacidad de pago y brechas de productos según el ingreso mensual e historial contractual de cada cliente.
6. **Comparación y recomendación con agente (Gemini API):** Análisis comparativo sobre los perfiles calculados para priorizar y justificar productos candidatos.
7. **Exportación estructurada para Power BI:** Generación de archivos planos en formato **CSV** o **XML** ordenados para su ingesta directa en Power BI Desktop.

## Stack Tecnológico

- **Lenguaje y Paradigma:** TypeScript / Node.js (enfoque orientado a objetos)
- **ORM y Base de Datos:** TypeORM + PostgreSQL (Supabase)
- **Agente IA:** Google Gemini API (capa gratuita) / OpenCode
- **Visualización / BI:** Power BI Desktop

## Estructura del Proyecto

```text
src/
├── config/          # Configuración de DataSource (TypeORM) y variables de entorno para Supabase
├── entities/        # Entidades mapeadas a Ciudad, Cliente, Producto, TipoProducto y ClienteProducto
├── services/        # Clases de cálculo financiero, resúmenes, perfilamiento, agente y exportación
└── index.ts         # Punto de entrada y orquestación del flujo