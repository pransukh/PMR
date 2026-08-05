import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SearchSlotRequest } from '../components/appointmentScheduling/appointmentScheduling.component';
import { API_PATHS } from '../constants/API_PATHS';

@Injectable({
    providedIn: 'root'
})

export class AppointmentsService {

    constructor(private http: HttpClient) { }
    private apiUrl = environment.apiBaseUrl;
    getAllDocOnSelectedDate(requestObject: SearchSlotRequest): Observable<any> {
                
        const API_URL = `${this.apiUrl}`+API_PATHS.SLOTS_AVAILABLE

        return this.http.post<any>(API_URL,requestObject);
    }
}