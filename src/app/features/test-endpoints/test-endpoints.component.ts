import { Component, OnInit } from '@angular/core';
import { TestEpService } from '../../services/test-ep.service';

@Component({
  selector: 'app-test-endpoints',
  standalone: true,
  imports: [],
  templateUrl: './test-endpoints.component.html',
  styleUrls: ['./test-endpoints.component.scss'],
})
export class TestEndpointsComponent implements OnInit {
  constructor(private _testEpS: TestEpService) {}

  ngOnInit() {}

  consultEndPoint() {
    this._testEpS.getPing().subscribe({
      next: (data) => {
        console.log(data.message);
      },
      error: (error) => {
        console.error('Error al hacer ping:', error);
      },
    });
  }
}
