# jordi-portfolio-product-analyzer
Backend en TypeScript con TypeORM y SQL Server (BANCO_JORDI) para cálculo financiero de cuotas, resúmenes de cartera, perfilamiento comparativo de clientes, comparación de productos mediante Gemini API y exportación estructurada en CSV/XML para Power BI.

## Funcionalidades Principales

1. **Conexión a SQL Server (`BANCO_JORDI`) con TypeORM:** Mapeo de entidades (`Ciudad`, `TipoProducto`, `Producto`, `Cliente`, `ClienteProducto`) sin dependencia de vistas ni procedimientos almacenados.
2. **Calculadora de cuota estimada de préstamo:** Cálculo de amortización mensual según monto, tasa de interés anual y plazo máximo del producto.
3. **Resúmenes de cartera por ubicación:** Agregación de clientes, contratos vigentes y saldos por departamento y ciudad.
4. **Resúmenes de cartera por producto y moneda:** Consolidación de saldos, montos iniciales y distribución por tipo de producto (`Cuenta`, `Tarjeta`, `Prestamo`, `Inversion`, `Seguro`) y moneda (`USD`, `GTQ`, `EUR`).
5. **Perfilamiento comparativo en TypeScript:** Evaluación determinista de elegibilidad, capacidad de pago y brechas de productos según el ingreso mensual e historial contractual de cada cliente.
6. **Comparación y recomendación con agente (Gemini API):** Análisis comparativo sobre los perfiles calculados para priorizar y justificar productos candidatos.
7. **Exportación estructurada para Power BI:** Generación de archivos planos en formato **CSV** o **XML** ordenados para su ingesta directa en Power BI Desktop.

## Stack Tecnológico

* **Lenguaje y Runtime:** TypeScript / Node.js
* **ORM y Base de Datos:** TypeORM + Microsoft SQL Server (`BANCO_JORDI`)
* **Agente IA:** Google Gemini API (capa gratuita) / OpenCode
* **Visualización / BI:** Power BI Desktop

## Estructura del Proyecto

```text
src/
├── config/          # Configuración de DataSource (TypeORM) y variables de entorno
├── entities/        # Entidades mapeadas a dbo.Ciudad, dbo.Cliente, dbo.Producto, etc.
├── services/        # Calculadora financiera, resúmenes, perfilamiento, agente y exportación
└── index.ts         # Punto de entrada y orquestación del flujo
