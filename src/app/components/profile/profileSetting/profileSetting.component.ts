import { Component } from "@angular/core";

interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  role: string;
  lastLoginAt: string;
  lastLoginIp: string;
  lastLoginDevice: string;
}

@Component({
    standalone: true,
    selector: "ht-profileSetting",
    templateUrl: "./profileSetting.component.html",
    styleUrl: "./profileSetting.component.css"
})

class ProfileSetting {
    options:any = { 
        weekday: 'short', 
        month: 'short', 
        day: '2-digit', 
        year: 'numeric', 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
    };
    user:UserProfile = {
        name: 'Digvijay Chauhan',
        email: 'digvijaychauhan@gmail.com',
        avatarUrl: '/doctors/2.jpg',
        role: 'Admin',
        lastLoginAt: new Date().toLocaleString('en-US', this.options).replace(/,/g, ''),
        lastLoginIp: '127.0.0.1',
        lastLoginDevice: 'Chrome on Windows'
    };
}

export default ProfileSetting;
