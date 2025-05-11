import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-firstcomponent',
  imports: [],
  templateUrl: './firstcomponent.component.html',
  styleUrl: './firstcomponent.component.scss'
})
export class FirstcomponentComponent {
  subscription: Subscription = new Subscription();
  weatherData: any;

  constructor(private _api: ApiService) {

  }

  ngOnInit() {
    this.subscription = this._api.apiSubject.subscribe((resp) => {
      this.doAfterResp(resp);

    })

    this.initialCalls()

  }

  doAfterResp(resp:any) {
    switch (resp.purpose){
      case "WeatherForecast":
        this.weatherData = resp.result;
        console.log(resp.result);
      break;
      
    }
  }

  initialCalls() {
    this._api.getApiService("WeatherForecast", [], "WeatherForecast")
  }




}
