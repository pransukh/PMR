import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Button } from "primeng/button";
import { Router } from "@angular/router";
import InputField from '../../utils/inputField/inputField.component';
import DropDownMenu from '../../utils/dropDownMenu/dropDownMenu.component';
import Calendar from '../../utils/calendar/calendar.component';
import {DATE_FORMAT} from '../../constants/DateFormats'
import {AppointmentsService} from '../../services/appointments.service'

interface DoctorSlotResponse {
  doctorID: number;
  doctorName: string;
  imageURI:string;
  slots: {
    Morning?: string[];
    Afternoon?: string[];
    Evening?: string[];
  };
}

// Simple interfaces to model the data
interface Doctor {
  id: number;
  name: string;
  departmentId: number;
  image: string;
  date: string;
}

interface TimeSlot {
  time: string;
  status: 'booked' | 'available' | 'selected';
}
interface Department {
  name: string;
  id: number;
}

export interface SearchSlotRequest {
  appointmentDate: Date,
  departmentName: string,
  doctorName: string
}

@Component({
    standalone: true,
    selector: "ht-appointmentScheduling",
    templateUrl: "./appointmentScheduling.component.html",
    styleUrl: "./appointmentScheduling.component.css",
    imports: [Button,CommonModule, FormsModule, ReactiveFormsModule, InputField, Calendar,DropDownMenu]
})

class AppointmentScheduling {

  DATE_FORMAT = DATE_FORMAT;
  private appointmentsService = inject(AppointmentsService);
  appointmentSchedulingDate!: Date;
  appointmentDepartment: string[] = [""];
  appointmentDoctorName: string = "";
  protected readonly Object = Object; 
  menuItems:string[] = ["HEART", "ENT", "BONE", "NECK", "LEG", "HAND", "OTHER"];
  selectedItems:string[] = []
  blockedItems:string[] = ["NECK"]

  availableDoctors: DoctorSlotResponse[] = [];
selectedDoctorSlotData!: DoctorSlotResponse;

  backToAppointmentList(){
      this.router.navigate(['/appointments']);
  }
  // Search parameters
  searchDate: string = '';
  drNameSearch: string = '';
  departmentName: string = '';

  // Data arrays
  doctors: Doctor[] = [];
  selectedDoctor: DoctorSlotResponse | null = null;
  selectedSlot: string | null = null;
selectedDepartment: Department | null = null;
  // Form group for patient details
  patientForm: FormGroup;
departments: Department[] = [
  { name: 'Cardiology', id: 1 },
  { name: 'Orthopedics', id: 2 },
  { name: 'Gynecology', id: 3 },
  { name: 'Neurology', id: 4 },
  { name: 'Pediatrics', id: 5 }
];
  // Mock time slot categories mapping to UI layout
  morningSlots: TimeSlot[] = [
    { time: '08-09', status: 'booked' },
    { time: '09-10', status: 'available' },
    { time: '10-11', status: 'available' },
    { time: '11-12', status: 'available' }
  ];

  afternoonSlots: TimeSlot[] = [
    { time: '12-01', status: 'booked' },
    { time: '01-02', status: 'available' },
    { time: '02-03', status: 'available' },
    { time: '03-04', status: 'available' }
  ];

  eveningSlots: TimeSlot[] = [
    { time: '04-05', status: 'booked' },
    { time: '05-06', status: 'available' },
    { time: '06-07', status: 'available' },
    { time: '07-08', status: 'available' }
  ];
doctorsAvailable:Doctor[] = [
            { id: 1,name: 'Dr. Sam', departmentId:1,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8CVWhfoRsUH0fnBEp9SIvpuF-lhbX_tMiAPbCH-ldyQ&s=10",date:"2026-07-17"},
            { id: 2,name: 'Dr. Sheetal', departmentId:2,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi-tzBJ3dm94MnYVJ1SaVbABDo2d9Aps3hwuIHDxbA8Q&s=10",date:"2026-07-17"},
            { id: 3,name: 'Dr. Jyoti', departmentId:3,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi-tzBJ3dm94MnYVJ1SaVbABDo2d9Aps3hwuIHDxbA8Q&s=10",date:"2026-07-18"},
            { id: 4,name: 'Dr. Rome', departmentId:4,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8CVWhfoRsUH0fnBEp9SIvpuF-lhbX_tMiAPbCH-ldyQ&s=10",date:"2026-07-16"},
            { id: 5,name: 'Dr. Viney', departmentId:5,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8CVWhfoRsUH0fnBEp9SIvpuF-lhbX_tMiAPbCH-ldyQ&s=10",date:"2026-07-16"},
        ];
  constructor(private router: Router,private fb: FormBuilder) {
    this.patientForm = this.fb.group({
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      primaryPhone: ['', [Validators.required,Validators.pattern('^[0-9]{10}$')]],
      secondaryPhone: [''],
      email: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      emergencyContactName: ['', Validators.required],
      emergencyPhone: ['', [Validators.required,Validators.pattern('^[0-9]{10}$')]],
      emergency2ndPhone: [''],
      description: ['']
    });
  }

  getWeekdayName(dateString: string): string {
    const date = new Date(dateString);
    const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
    return day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
}

  // Step 1 Trigger: Triggered on input change or search button click
  searchDoctors() {
    if (this.searchDate || this.drNameSearch || this.selectedDepartment) {
      // Mock API response matching the image layout grid
      this.doctors = this.doctorsAvailable.filter((doc) => {
        const matchesName = this.drNameSearch 
          ? doc.name.toLowerCase().includes(this.drNameSearch.toLowerCase()) 
          : true;
          
        const matchesDepartment = this.selectedDepartment 
          ? doc.departmentId === this.selectedDepartment?.id 
          : true;
          
        // Add your date filtering logic here if needed (e.g., doc.availableDates.includes(this.searchDate))
        const matchesDate = this.searchDate ? doc.date.includes(this.searchDate) : true; 

        return matchesName && matchesDepartment && matchesDate;
      }).map((doc) => ({
        id:doc.id,
        name: doc.name,
        departmentId: doc.departmentId,
        date: doc.date,
        image: doc.image // Replace with your real assets
      }));
      
      // Reset subsequent steps if fresh search happens
      this.selectedDoctor = null;
      this.selectedSlot = null;
    }
    console.log(this.doctors);
  }

  // Step 2 Selection
  selectDoctor(doctor: DoctorSlotResponse) {
    this.selectedDoctor = doctor;
    this.selectedSlot = null; // Reset slot if doctor changes
  }

  // Step 3 Selection
  selectSlot(slot:any) {
    if (slot.status === 'booked') return;
    this.selectedSlot = slot;
  }

  
isSubmitting = false;
  // Submit Action
  onSubmit() {
    if (this.isSubmitting) return;

    // 1. Instantly lights up all @if (...touched) conditions across the entire form
    this.patientForm.markAllAsTouched(); 

    // 2. Safely check the absolute state of the form
    if (this.patientForm.invalid) {
      return; 
    }
    
    this.isSubmitting = true;

    if (this.patientForm.valid) {
      const payload = {
        date: this.appointmentSchedulingDate,
        doctor: this.selectedDoctor?.doctorID,
        slot: this.selectedSlot,
        patientDetails: this.patientForm.value
      };
      console.log('Booking Confirmed Payload:', payload);
      this.selectedDoctor = null;
      this.selectedSlot = null;
      this.isSubmitting = false;
      this.patientForm.reset();
      // Call your HTTP Service here
    } 
  }

  onCancel() {
    // Reset wizard
    this.selectedDoctor = null;
    this.selectedSlot = null;
    this.patientForm.reset();
  }

  onDateSelected(date: Date) {
    this.appointmentSchedulingDate = date;
    this.selectedDoctor = null;
    this.selectedSlot = null;
    this.makeApiCall()
  }

  onDepartmentSelected(department: string[]) {
    this.appointmentDepartment = department;
    this.makeApiCall()
  }

  onDoctorSelected(doctor: string) {
    this.appointmentDoctorName = doctor;
    this.makeApiCall()
  }

  makeApiCall(){
    // const reqObject:SearchSlotRequest = {
    //   appointmentDate: this.appointmentSchedulingDate,
    //   departmentName: this.appointmentDepartment[0],
    //   doctorName: this.appointmentDoctorName
    // }

    // this.appointmentsService.getAllDocOnSelectedDate(reqObject).subscribe({
    //   next: (response) => {
    //     this.availableDoctors = response.data;
    //     console.log("response,", this.availableDoctors);
    //   },
    //   error: (err) => {
    //     console.error(err);
    //   }
    // });
    this.availableDoctors =  [
        {
          "doctorID": 1,
          "doctorName": "Jagdeep",
          "imageURI":"/doctors/2.jpg",
          "slots": {
              "Morning": [
                  "08:00-09:00",
                  "09:00-10:00"
              ],
              "Afternoon": [
                  "14:00-15:00"
              ],
              "Evening": [
                  "16:00-17:00",
                  "17:00-18:00"
              ]
          }
        },
        {
          "doctorID": 2,
          "doctorName": "Ashima",
          "imageURI":"/doctors/8.jpg",
          "slots": {
              "Morning": [
                  "09:00-09:30",
                  "09:30-10:00",
                  "10:00-10:30",
                  "10:30-11:00"
              ],
              "Afternoon": [
                  "12:00-12:30"
              ]
          }
        },
        {
          "doctorID": 3,
          "doctorName": "Jai Dev",
          "imageURI":"/doctors/4.jpg",
          "slots": {
              "Morning": [
                  "10:00-10:30",
                  "10:30-11:00"
              ],
              "Afternoon": [
                  "12:00-12:30"
              ]
          }
        },
        {
          "doctorID": 9,
          "doctorName": "Dr. Sneha Reddy",
          "imageURI":"/doctors/7.jpg",
          "slots": {
            "Morning": [
                  "08:30-09:00",
                  "09:00-09:30",
                  "09:30-10:00",
                  "10:00-10:30",
                  "10:30-11:00"
              ],
              "Afternoon": [
                  "02:00-02:30",
                  "02:30-03:00",
                  "03:00-03:30",
                  "03:30-04:00"
              ]             
          }
        },
        {
          "doctorID": 10,
          "doctorName": "Dr. Neha",
          "imageURI":"/doctors/3.jpg",
          "slots": {
            "Morning": [
                  "08:30-09:00",
                  "09:00-09:30",
                  "09:30-10:00",
                  "10:00-10:30",
                  "10:30-11:00"
              ],
              "Afternoon": [
                  "02:00-02:30",
                  "02:30-03:00",
                  "03:00-03:30",
                  "03:30-04:00"
              ]
          }
        }
    ]
  }

  showBottomDiv = false; // Example trigger variable

  handleButtonClick(element: HTMLElement): void {
    // 1. Perform your other task first (e.g. reveal content or switch a flag)
    this.showBottomDiv = true;

    // 2. Delay the scroll so the browser calculates the new layout positions first
    setTimeout(() => {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }, 0); // A 0ms timeout is enough to defer execution until the next loop
  }
}
export default AppointmentScheduling;
