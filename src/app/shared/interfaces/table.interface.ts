/**
 * Interfaz para definir una columna de la tabla
 */
export interface TableColumn {
  identifier: string;           // key única para acceder a los datos
  name: string;                 // nombre visible en el header
  sortable?: boolean;           // permite ordenamiento
  type?: 'text' | 'icon' | 'number' | 'date'; // tipo de dato para formateo
  width?: string;               // ancho de columna (ej: "100px", "20%")
  class?: string;               // clases CSS personalizadas
  iconMap?: { [key: string]: any }; // mapa para convertir valores a iconos
}

/**
 * Interfaz para una fila de la tabla
 */
export interface TableRow {
  [key: string]: any;           // flexible para cualquier dato
  selected?: boolean;           // si la fila está seleccionada
}

/**
 * Interfaz para la configuración general de la tabla
 */
export interface TableConfig {
  pagination?: boolean;         // habilitar paginación
  pageSize?: number;            // elementos por página
  selectableRows?: boolean;     // permitir selección de filas
  striped?: boolean;            // filas alternadas
  hover?: boolean;              // hover effect
  bordered?: boolean;           // bordes
  small?: boolean;              // tabla compacta
}
