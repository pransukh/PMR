type TimeSlot = {
    morning?: string[];
    after_noon?: string[];
    evening?: string[];
  };
  
  type Day =
    | "mon"
    | "tue"
    | "wed"
    | "thu"
    | "fri"
    | "sat"
    | "sun";
  
    export interface DoctorSchedule {
    doctorName: string;
    department: string;
    OPD: Day[];
    unavailable: Day[];
    onleave: Day[];
  
    mon: TimeSlot;
    tue: TimeSlot;
    wed: TimeSlot;
    thu: TimeSlot;
    fri: TimeSlot;
    sat: TimeSlot;
    sun: TimeSlot;
  };
  
  type Doctors = DoctorSchedule[];

//------------ New Approach --------
interface Doctor {
  name: string;
  image: string;
}

interface Department {
  department: string;
  doctors: Doctor[];
}

export interface DepartmentResponse {
  departments: Department[];
}
  

 