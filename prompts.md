### **Prompt para crear los entities**

Usa el MCP server "postgrest" para conectarte a la base de datos y obtener la estructura completa de todas las tablas, columnas, llaves primarias, llaves foráneas, tipos de datos y restricciones.

Con esa información, **genera automáticamente los entities en TypeORM** y crea un archivo por entidad dentro de:
`src/core/infrastructure/entities/`

### **Requisitos estrictos para cada Entity:**

1.  **Cada columna debe especificar el nombre real del campo de la tabla** usando `name: '...'` dentro del decorador.
2.  **Debes incluir el tipo de dato exacto de Postgres** en el decorador, ejemplo: `'character varying'`, `'timestamp with time zone'`, `'smallint'`, `'integer'`, `'boolean'`, `'uuid'`, etc.
3.  **Debes registrar todas las restricciones del campo**, incluyendo cuando apliquen:
    - `nullable: true/false`
    - `unique: true`
    - `length` para tipos string
    - `precision` y `scale` para decimales
    - `default` cuando exista

4.  **Las relaciones deben generarse automáticamente** (OneToOne, OneToMany, ManyToOne, ManyToMany, JoinColumn, JoinTable) según la BD.
5.  Convertir los nombres de columnas a **camelCase** para la propiedad en TypeScript, pero conservar el nombre original con `name:` en el decorador.
6.  Exportar cada entidad con `export class NombreEntidad`.

### **Ejemplo esperado del nivel de detalle:**

```ts
@PrimaryGeneratedColumn({ type: 'smallint', name: 'country_id' })
countryId: number;

@Column('character varying', { name: 'name', length: 100 })
name: string;

@Column('character', { name: 'code', length: 2 })
code: string;

@Column('timestamp with time zone', { name: 'updated_at', nullable: true })
updatedAt: Date | null;
```