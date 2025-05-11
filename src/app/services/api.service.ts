import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) { }
  apiSubject = new Subject();


  getApiService(url: string , attr:Array<string>, purpose: string){
    url = environment.baseUrl + url;
    this.http.get(url).subscribe((resp) => {
      this.apiSubject.next({result: resp, purpose: purpose});
    })
  }
}
