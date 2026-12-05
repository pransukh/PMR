import { CommonModule } from "@angular/common";
import { Component, NgModule } from "@angular/core";
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TablePageEvent } from 'primeng/table';
import { Paginator, PaginatorModule, PaginatorState } from 'primeng/paginator';
import { Router } from "@angular/router";
import Calendar from "../../utils/calendar/calendar.component";
import DropDownMenu from "../../utils/dropDownMenu/dropDownMenu.component";
import InputField from "../../utils/inputField/inputField.component";
import { APPOINTMENT_DEPARTMENTS } from "../../constants/ReuseableOptionList";

interface Customer {
    name: string;
    age: string;
    date: string;
    time: string;
    status: string;
    doctor: string;
}

@Component({
    standalone: true,
    selector: "ht-appointments",
    templateUrl: "./appointments.component.html",
    styleUrl: "./appointments.component.css",
    imports: [ButtonModule, TableModule, TagModule, PaginatorModule, CommonModule, Calendar,DropDownMenu,InputField ]
})

class Appointments {
    constructor(private router: Router) { }
    departmentOptions: string[] = [...APPOINTMENT_DEPARTMENTS];
    showCards = true;
    showDetails = false;

    scheduleAppointment() {
        this.router.navigate(['/appointments/new']);
    }
    cardSelected() {
        console.log("card selected")
    }
}

export default Appointments;
