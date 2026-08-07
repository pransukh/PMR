import { Component, ElementRef, HostListener, inject, ViewChild } from "@angular/core";
import { Button } from "primeng/button";
import { DividerModule } from 'primeng/divider';
import { SidebarToggleService } from "../../services/sidebarToggle.service";
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
    standalone: true,
    selector: "ht-app-header",
    templateUrl: "./header.component.html",
    styleUrl: "./header.component.css",
    imports: [Button, DividerModule, AvatarModule, BadgeModule,RouterLink, RouterOutlet]
})


class Header {

    protected sidebarService = inject(SidebarToggleService);
    isProfileMenuOpen: boolean = false;
    userName: string = "Digvijay Chauhaaasdfasdfasdfasfasfasdfasdfasdfasn";
    userRole: string = "Admin";
    userNameInitials: string = this.userName.substring(0,1);



    @ViewChild('profileMenuListContainer') profileMenuListContainer!: ElementRef;
    @HostListener('document:click', ['$event'])

    onDocumentClick(event: MouseEvent) {
        if (!this.isProfileMenuOpen) return;

        const clickedInside = this.profileMenuListContainer.nativeElement.contains(event.target);

        if (!clickedInside) {
            this.isProfileMenuOpen = false;
        }
    }


    toggleProfileMenu() {
        this.isProfileMenuOpen = !this.isProfileMenuOpen;
    }

}

export default Header;