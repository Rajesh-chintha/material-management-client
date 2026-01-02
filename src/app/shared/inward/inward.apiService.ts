import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';

@Injectable({
  providedIn: 'root'
})
export class InwardApiService {
  private apiUrl = '/api/inward'; // Change this to your actual API endpoint

  constructor(private _api: ApiService) { }

  // Fetch materials
  getMaterials(): void {
    this._api.getApiService(`${this.apiUrl}/materials`, [], 'getMaterials');
  }

  // Fetch batches
//   getBatches(): Observable<any[]> {
//     this._api.get<any[]>(`${this.apiUrl}/batches`);
//   }

//   // Create material inward
//   createMaterialInward(data: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/material`, data);
//   }

//   // Create batch
//   createBatch(data: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/batch`, data);
//   }

//   // Update batch
//   updateBatch(id: number, data: any): Observable<any> {
//     return this.http.put(`${this.apiUrl}/batch/${id}`, data);
//   }

//   // Delete batch
//   deleteBatch(id: number): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/batch/${id}`);
//   }
}
