import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableDirective } from '@coreui/angular';
import { IconDirective } from '@coreui/icons-angular';
import { TableColumn, TableRow, TableConfig } from '../../interfaces/table.interface';

@Component({
  selector: 'app-top-es-table',
  standalone: true,
  imports: [CommonModule, FormsModule, TableDirective, IconDirective],
  templateUrl: './top-es-table.component.html',
  styleUrls: ['./top-es-table.component.scss']
})
export class TopEsTableComponent implements OnInit, OnChanges {

  @Input() columns: TableColumn[] = [];
  @Input() rows: TableRow[] = [];
  @Input() config: TableConfig = {
    pagination: true,
    pageSize: 10,
    selectableRows: true,
    striped: true,
    hover: true,
    bordered: true
  };

  @Output() rowsSelected = new EventEmitter<TableRow[]>();
  @Output() pageChanged = new EventEmitter<number>();

  // Propiedades de paginación
  currentPage: number = 1;
  pageSize: number = 10;
  totalItems: number = 0;

  // Propiedades internas
  paginatedRows: TableRow[] = [];
  selectedRows: TableRow[] = [];

  // Exponer Math al template
  Math = Math;

  constructor() { }

  ngOnInit() {
    this.initTable();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['rows'] || changes['config']) {
      this.initTable();
    }
  }

  /**
   * Inicializa la tabla y aplica paginación
   */
  private initTable(): void {
    this.totalItems = this.rows.length;
    this.pageSize = this.config.pageSize || 10;
    this.currentPage = 1;
    this.selectedRows = [];
    this.updatePaginatedRows();
  }

  /**
   * Actualiza las filas mostradas según la página actual
   */
  private updatePaginatedRows(): void {
    if (this.config.pagination) {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.paginatedRows = this.rows.slice(startIndex, endIndex);
    } else {
      this.paginatedRows = this.rows;
    }
  }

  /**
   * Maneja el cambio de página
   */
  onPageChange(page: number): void {
    this.currentPage = page;
    this.updatePaginatedRows();
    this.pageChanged.emit(page);
  }

  /**
   * Maneja la selección de una fila
   */
  toggleRowSelection(row: TableRow): void {
    row.selected = !row.selected;
    this.updateSelectedRows();
  }

  /**
   * Selecciona o deselecciona todas las filas
   */
  toggleSelectAll(event: any): void {
    const isChecked = event.target.checked;
    this.paginatedRows.forEach(row => {
      row.selected = isChecked;
    });
    this.updateSelectedRows();
  }

  /**
   * Actualiza el array de filas seleccionadas
   */
  private updateSelectedRows(): void {
    this.selectedRows = this.rows.filter(row => row.selected);
    this.rowsSelected.emit(this.selectedRows);
  }

  /**
   * Obtiene el valor para una celda, aplicando formateo si es necesario
   */
  getCellValue(row: TableRow, column: TableColumn): any {
    const value = row[column.identifier];

    switch (column.type) {
      case 'icon':
        return column.iconMap?.[value] || value;
      case 'number':
        return typeof value === 'number' ? value.toLocaleString() : value;
      case 'date':
        return value ? new Date(value).toLocaleDateString() : '';
      default:
        return value;
    }
  }

  /**
   * Verifica si todas las filas están seleccionadas
   */
  areAllSelected(): boolean {
    return this.paginatedRows.length > 0 && 
           this.paginatedRows.every(row => row.selected);
  }

  /**
   * Obtiene las clases CSS de la tabla
   */
  getTableClasses(): string {
    const classes = [];
    if (this.config.striped) classes.push('table-striped');
    if (this.config.hover) classes.push('table-hover');
    if (this.config.bordered) classes.push('table-bordered');
    if (this.config.small) classes.push('table-sm');
    return classes.join(' ');
  }

  /**
   * Calcula el total de páginas
   */
  getTotalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  /**
   * Obtiene los números de página a mostrar (máx 5)
   */
  getPageNumbers(): number[] {
    const totalPages = this.getTotalPages();
    const maxPages = 5;
    const pages: number[] = [];
    
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPages / 2));
    let endPage = Math.min(totalPages, startPage + maxPages - 1);
    
    if (endPage - startPage + 1 < maxPages) {
      startPage = Math.max(1, endPage - maxPages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }

}
