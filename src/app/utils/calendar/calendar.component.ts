import { Component, ElementRef, HostListener, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  standalone: true,
  selector: "ht-calendar",
  templateUrl: "./calendar.component.html",
  styleUrl: "./calendar.component.css",
  imports: [CommonModule]
})

class Calendar {
  // Grab a reference to the outermost container element
  @ViewChild('calendarContainer') calendarContainer!: ElementRef;
  // Listen to global document click events
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    // If the calendar is closed, we don't need to check anything
    if (!this.isCalendarOpen) return;

    // Check if the clicked target is inside our calendar container
    const clickedInside = this.calendarContainer.nativeElement.contains(event.target);

    // If the user clicked outside, close the calendar
    if (!clickedInside) {
      this.isCalendarOpen = false;
    }
  }
  isCalendarOpen = false;
  toggleCalendar() {
    console.log("was: ", this.isCalendarOpen === true ? 'opened' : 'closed')
    this.isCalendarOpen = !this.isCalendarOpen;
    console.log("is now: ", this.isCalendarOpen === true ? 'opened' : 'closed')

  }

  log(message: string) {
    console.log(message);
  }

  submitting = false;
  selectedMenuItemValue = "Submitting ...";
  selectMenuItem(item: string) {
    this.selectedMenuItemValue = item;
  }


  selectedDateToShow = "";
  scheduledDate: string[] = ["14", "16"]
  onDateClick(date: any): void {
    if (!date || this.isPastDate(date)) {
      return;
    }

    this.selectedDateFunc(this.Months[this.currentMonth], date, this.currentYear);
    this.toggle(date);
    this.toggleCalendar()
  }
  selectedDateFunc(month: string, date: string, year: number) {
    console.log(month, date, year)
    this.selectedDateToShow = month + "-" + date + "-" + year;
  }
  selectedDate = "";
  isSelected = true;

  toggle(date: string) {
    this.selectedDate = date;
  }

  Days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  Months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  week: any[] = [];
  month: any[][] = [];
  currentMonth!: number;
  currentYear!: number;
  constructor(private router: Router) {

    const calendarDate = new Date(2026, 6, 14);

    this.currentMonth = calendarDate.getMonth();
    this.currentYear = calendarDate.getFullYear();

    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay(); // 3 (Wed)
    const totalDays = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

    console.log("First Day:", this.Days[firstDay]);
    console.log("Total Days:", totalDays);

    let day = 1;
    let week: any[] = new Array(7).fill(null);

    // Fill first week
    for (let i = firstDay; i < 7 && day <= totalDays; i++) {
      week[i] = day++;
    }

    this.month.push(week);

    // Fill remaining weeks
    while (day <= totalDays) {

      week = new Array(7).fill(null);

      for (let i = 0; i < 7 && day <= totalDays; i++) {
        week[i] = day++;
      }

      this.month.push(week);
    }

    console.log(this.month);
  }

  isPastDate(day: number): boolean {
    if (!day) return false;

    const dateToCheck = new Date(this.currentYear, this.currentMonth, day);

    // Remove time from today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return dateToCheck < today;
  }
}

export default Calendar;
