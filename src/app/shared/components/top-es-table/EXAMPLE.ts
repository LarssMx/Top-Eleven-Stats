/**
 * EJEMPLO DE USO DEL COMPONENTE TOP-ES-TABLE
 * 
 * Este archivo muestra cómo utilizar el componente de tabla dinámica
 * en cualquier otro componente
 */

import { Component, OnInit } from '@angular/core';
import { TopEsTableComponent } from '@shared/components/top-es-table/top-es-table.component';
import { TableColumn, TableRow, TableConfig } from '@shared/interfaces/table.interface';
import { cifMx, cifPt, cifEs, cifFr, cifDe, cifIt } from '@coreui/icons';

@Component({
  selector: 'app-example-table',
  standalone: true,
  imports: [TopEsTableComponent],
  template: `
    <div class="container mt-5">
      <h1>Ejemplo de Tabla Dinámica</h1>
      
      <app-top-es-table 
        [columns]="columns"
        [rows]="rows"
        [config]="tableConfig"
        (rowsSelected)="onRowsSelected($event)"
        (pageChanged)="onPageChanged($event)">
      </app-top-es-table>

      <!-- Mostrar filas seleccionadas -->
      <div *ngIf="selectedRows.length > 0" class="mt-4">
        <h3>Filas seleccionadas:</h3>
        <pre>{{ selectedRows | json }}</pre>
      </div>
    </div>
  `
})
export class ExampleTableComponent implements OnInit {

  // ⭐ IMPORTANTE: Importar los iconos de CoreUI que necesites
  // Aquí guardamos los iconos en un objeto
  private iconos = {
    'Mexico': cifMx,
    'Portugal': cifPt,
    'Spain': cifEs,
    'France': cifFr,
    'Germany': cifDe,
    'Italy': cifIt
  };

  columns: TableColumn[] = [
    {
      identifier: 'id',
      name: '#',
      width: '60px'
    },
    {
      identifier: 'name',
      name: 'Nombre',
      type: 'text'
    },
    {
      identifier: 'country',
      name: 'País',
      type: 'icon',
      // ⭐ AQUÍ: pasamos los iconos importados directamente (no strings)
      iconMap: this.iconos
    },
    {
      identifier: 'email',
      name: 'Email',
      type: 'text'
    },
    {
      identifier: 'score',
      name: 'Puntuación',
      type: 'number'
    }
  ];

  rows: TableRow[] = [
    {
      id: '1',
      name: 'Mark Johnson',
      country: 'Mexico',        // ⭐ este valor busca en iconMap
      email: 'mark@example.com',
      score: 1250
    },
    {
      id: '2',
      name: 'Jacob Smith',
      country: 'Portugal',       // ⭐ este valor busca en iconMap
      email: 'jacob@example.com',
      score: 980
    },
    {
      id: '3',
      name: 'Larry the Bird',
      country: 'Spain',          // ⭐ este valor busca en iconMap
      email: 'larry@example.com',
      score: 1100
    },
    {
      id: '4',
      name: 'John Doe',
      country: 'Mexico',
      email: 'john@example.com',
      score: 890
    },
    {
      id: '5',
      name: 'Jane Wilson',
      country: 'Portugal',
      email: 'jane@example.com',
      score: 1450
    }
  ];

  tableConfig: TableConfig = {
    pagination: true,
    pageSize: 3,           // 3 filas por página
    selectableRows: true,  // permitir selección
    striped: true,         // filas alternadas
    hover: true,           // efecto hover
    bordered: true,        // bordes
    small: false           // tamaño normal
  };

  selectedRows: TableRow[] = [];
  currentPage: number = 1;

  ngOnInit() {
    // Aquí puedes cargar datos de un servicio
  }

  onRowsSelected(rows: TableRow[]): void {
    console.log('Filas seleccionadas:', rows);
    this.selectedRows = rows;
  }

  onPageChanged(page: number): void {
    console.log('Página actual:', page);
    this.currentPage = page;
  }
}
