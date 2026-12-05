import { Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { formatDate, parseDate } from "../dateFormats";
import {DAY_3_CHAR_NAME} from "../../constants/Days"
import {MONTH_FULL_NAME} from "../../constants/Months"
import { DATE_FORMAT } from "../../constants/DateFormats";

@Component({
  standalone: true,
  selector: "ht-calendar",
  templateUrl: "./calendar.component.html",
  styleUrl: "./calendar.component.css",
  imports: [CommonModule]
})

class Calendar {

  @Input() min!: number; // min in past, year (1 jan 2000)
  @Input() max!: number; // max in future, year(31 Dec 2030)

  @Input() disableToday!: boolean;
  @Input() highlightToday!: boolean;
  @Input() disablePast!: boolean;
  @Input() disableFuture!: boolean;

  @Input() mode: 'single' | 'range' | 'multiple' = 'single';
  @Input() blockedDates: string[] = [];
  @Input() dateFormat: DATE_FORMAT = DATE_FORMAT.DD_MM_YYYY;

  @Output() dateSelected = new EventEmitter<Date>();


  ngOnInit() {
    this.highlightToday = true;
    let today = new Date();
    this.dateInputField = formatDate(today, this.dateFormat)
    this.dateSelected.emit(today)
    this.makeCalendar()
  }


  @ViewChild('calendarContainer') calendarContainer!: ElementRef;
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {

    const clickedInside = this.calendarContainer.nativeElement.contains(event.target);

    if (!clickedInside) {
      this.isCalendarOpen = false;
      this.isChangingMonth = false;
      this.isChangingYear = false;
      const currentDate = new Date();
      this.currentYear = currentDate.getFullYear();
      this.currentMonth = currentDate.getMonth();
      this.currentDate = currentDate.getDate();
      this.makeCalendar();

    }
  }


  isCalendarOpen = false;
  isChangingMonth = false;
  isChangingYear = false;
  selectedFirstDate = "";
  selectedSecondDate = "";
  scheduledDate: string[] = []
  array: string[] = [];
  arrayForUi: string[] = [];
  start: any;
  dateInputField: any = "";

  // Calendar Construction Init --

  Days = DAY_3_CHAR_NAME
  Months = MONTH_FULL_NAME;

  years = Array.from({ length: 16 }, (_, i) => new Date().getFullYear() + i);

  month: any[][] = [];
  currentMonth!: number;
  currentYear!: number;
  currentDate!: number;
  choosenYear!: number;
  choosenMonth!: number;

  makeCalendar() {
    this.month = [];

    if (this.currentMonth == null || this.currentYear == null) {
      const currentDate = new Date();
      this.currentYear = currentDate.getFullYear();
      this.currentMonth = currentDate.getMonth();
      this.currentDate = currentDate.getDate();
    }
    const calendarDate = new Date(this.currentYear, this.currentMonth, 1);

    this.currentMonth = calendarDate.getMonth();
    this.currentYear = calendarDate.getFullYear();

    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay(); // 3 (Wed), Means a month is starting on Wed
    const totalDays = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();



    let day = 1;
    let week: any[] = new Array(7).fill(null);
    for (let i = firstDay; i < 7 && day <= totalDays; i++) {
      const formattedDate = formatDate(new Date(this.currentYear, this.currentMonth, day), this.dateFormat);
      week[i] = formattedDate
      day++;

    }

    this.month.push(week);

    while (day <= totalDays) {
      week = new Array(7).fill(null);

      for (let i = 0; i < 7 && day <= totalDays; i++) {
        const formattedDate = formatDate(new Date(this.currentYear, this.currentMonth, day), this.dateFormat);
        week[i] = formattedDate
        day++;
      }

      this.month.push(week);
    }

  }

  displayDateOnly(date: string) {
    if (date == null) return "";
    return parseDate(date, this.dateFormat).getDate();
  }

  isHighlightToday(date: string) {
    if (date == null) return false;
    let today = new Date();
    today.setHours(0, 0, 0, 0)
    let [dayToday, monthToday, yearToday] = [today.getDate(), today.getMonth() + 1, today.getFullYear()];

    let parsedDateFromUI = parseDate(date, this.dateFormat);
    let [dayUI, monthUI, yearUI] = [parsedDateFromUI.getDate(), parsedDateFromUI.getMonth() + 1, parsedDateFromUI.getFullYear()];

    return dayToday == dayUI && monthToday == monthUI && yearToday == yearUI;

  }
  // Calendar Construction Done --
  selectedDateFunc(date: string) {
    const parsedDate = parseDate(date, this.dateFormat);
    return formatDate(parsedDate, this.dateFormat)
  }
  formatDateForUi(arrayForUi: any) {
    this.dateInputField = "";
    const sorted = [...arrayForUi].sort((a, b) => {
      return new Date(a).getTime() - new Date(b).getTime();
    });
    if (this.mode == "multiple") {
      for (let date of sorted) {
        this.dateInputField += this.selectedDateFunc(date) + ", ";
      }
    }

    if (this.mode == "single") {
      this.dateInputField += this.selectedDateFunc(sorted[0]);
    }

    if (this.mode == "range") {
      this.dateInputField = sorted[0];
      this.dateInputField += " - ";
      this.dateInputField += sorted[sorted.length - 1];
    }

  }

  onDateClick(date: any): void {
    if (!date || this.isDisabled(date)) {
      return;
    }

    if (this.mode === 'single') {
      this.array.push(date);
      this.arrayForUi = [...this.array];
      this.array = [];
      this.formatDateForUi(this.arrayForUi);
      this.toggleCalendar();
      this.dateSelected.emit(parseDate(date, this.dateFormat));
    }

    if (this.mode === 'range') {
      this.array.push(date);
      this.start = this.array[0];

      if (this.array.length > 1) {
        this.arrayForUi = [...this.array];
        this.array = [];
        this.formatDateForUi(this.arrayForUi);
        this.toggleCalendar();

      } else {
        this.array = [];
        this.array.push(date);
        this.arrayForUi = [];
        this.arrayForUi.push(date);
      }
    }

    if (this.mode === 'multiple') {

      this.array.push(date);
      this.arrayForUi = [...this.array];
      this.formatDateForUi(this.arrayForUi);
    }

  }

  toggleCalendar() {
    this.isCalendarOpen = !this.isCalendarOpen;
  }

  constructDateWithFormat(date: any) {
    const month = this.currentMonth + 1;
    return date + "/" + month + "/" + this.currentYear;
  }

  //Date Range 
  onMouseEnter(hoveredSecondDate: string) {
    if (hoveredSecondDate == null || this.mode === 'multiple' || this.mode === 'single' ||  this.isDisabled(hoveredSecondDate)) {
      return;
    }

    const formattedHoveredDate = parseDate(hoveredSecondDate, this.dateFormat)
    if (this.array.length !== 0) {
      const formatedFirstSelectedDate = parseDate(this.start, this.dateFormat)
      this.array.length = 0;
      if (formattedHoveredDate > formatedFirstSelectedDate) {

        while (formatedFirstSelectedDate <= formattedHoveredDate) {
          let date = formatDate(formatedFirstSelectedDate, this.dateFormat);
          this.array.push(date);
          formatedFirstSelectedDate.setDate(formatedFirstSelectedDate.getDate() + 1);
        }
      } else if (formattedHoveredDate < formatedFirstSelectedDate) {
        while (formatedFirstSelectedDate >= formattedHoveredDate) {
          let date = formatDate(formatedFirstSelectedDate, this.dateFormat);
          this.array.push(date);
          formatedFirstSelectedDate.setDate(formatedFirstSelectedDate.getDate() - 1);
        }
      } else {
        let date = formatDate(formattedHoveredDate, this.dateFormat);
        this.array.push(date);
      }
      this.array = this.array.filter(selectedDates => !this.blockedDates.includes(selectedDates));
      this.arrayForUi = [...this.array];
    }
  }

  checkModeAndRespondInBoolean(date: string): boolean {
    if (date == null) return false;
    const fromUiHovering = this.constructDateWithFormat(date);

    for (let day of this.arrayForUi) {

      const fromSelectedDateArray = this.constructDateWithFormat(day);
      if (fromSelectedDateArray === fromUiHovering) return true;
    }
    return false;
  }

  selectingMonth() {
    this.isChangingMonth = true;
    this.isCalendarOpen = false;
    this.isChangingYear = false;
  }

  selectingYear() {
    this.isChangingYear = true;
    this.isChangingMonth = false;
    this.isCalendarOpen = false;
  }

  previous() {
    const firstYear = this.years[0] ?? new Date().getFullYear();
    this.years = Array.from({ length: 16 }, (_, i) => firstYear - 16 + i);
  }

  next() {
    const firstYear = this.years[0] ?? new Date().getFullYear();
    this.years = Array.from({ length: 16 }, (_, i) => firstYear + 16 + i);

  }

  monthSelected(month: number) {
    this.currentMonth = month;
    this.makeCalendar();
    this.isCalendarOpen = true;
    this.isChangingMonth = false;
    this.isChangingYear = false;
  }

  yearSelected(year: number) {
    this.currentYear = year;
    this.makeCalendar();
    this.isCalendarOpen = true;
    this.isChangingMonth = false;
    this.isChangingYear = false;

  }

  incDecMonth(value: number) {
    this.currentMonth += value;
    this.makeCalendar();
  }

  isPastDate(date: any): boolean {

    if (!date) return false;

    const dateToCheck = parseDate(date, this.dateFormat);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dateToCheck < today;
  }

  isFutureDate(date: any): boolean {
    if (!date) return false;

    const dateToCheck = parseDate(date, this.dateFormat);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    console.log(dateToCheck, dateToCheck > today)
    return dateToCheck > today;
  }

  isScheduled(date: any) {
    return this.scheduledDate.includes(date)
  }

  isBlocked(date: any) {
    return this.blockedDates.includes(date)
  }

  outOfMinMaxRange(date: string) {
    let block: boolean = true;
    if (date == null) {
      return false;
    }

    const parsedDate = parseDate(date, this.dateFormat);
    if (parsedDate.getFullYear() > this.max || parsedDate.getFullYear() < this.min) {
      return block;
    } else {
      block = false;
    }
    return block;
  }

  isDisabled(date: string): boolean {
    if (!date) return true;
  
    const parsedDate = parseDate(date, this.dateFormat);
    parsedDate.setHours(0, 0, 0, 0);
  
    const today = new Date();
    today.setHours(0, 0, 0, 0);
  
    // Block manually blocked dates
    if (this.blockedDates != null && this.blockedDates.includes(date)) {
      return true;
    }
  
    // Block dates outside min/max year
    if (
      parsedDate.getFullYear() < this.min ||
      parsedDate.getFullYear() > this.max
    ) {
      return true;
    }
  
    // Block past dates
    if (this.disablePast && parsedDate < today) {
      return true;
    }
  
    // Block future dates
    if (this.disableFuture && parsedDate > today) {
      return true;
    }
  
    // Block today if required
    if (this.disableToday && parsedDate.getTime() === today.getTime()) {
      return true;
    }
  
    return false;
  }

}

export default Calendar;

