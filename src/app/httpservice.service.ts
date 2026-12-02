import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class HttpserviceService {
  constructor(private httpClient: HttpClient,private router: Router) { }


  post(endpoint: any, formData: any, callback: any) {
    this.httpClient.post(endpoint, formData, { withCredentials: true }).subscribe((response: any) => {
      callback(response);
    }, (error) => {
      console.log('post fail: ', error);
    })
  }

  get(endpoint: any, callback: any) {
    this.httpClient.get(endpoint, { withCredentials: true }).subscribe((response: any) => {
      callback(response);
    }, (error) => {
      console.log('get fail: ', error)
    })
  }


}
