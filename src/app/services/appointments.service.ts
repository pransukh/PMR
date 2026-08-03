import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SearchSlotRequest } from '../components/appointmentScheduling/appointmentScheduling.component';

@Injectable({
    providedIn: 'root'
})

export class AppointmentsService {

    constructor(private http: HttpClient) { }
    private apiUrl = environment.apiBaseUrl;
    getAllDocOnSelectedDate(requestObject: SearchSlotRequest): Observable<any> {
        console.log("in api call service", requestObject)
        return this.http.post<any>(`${this.apiUrl}/getSlots`,requestObject);
    }
}