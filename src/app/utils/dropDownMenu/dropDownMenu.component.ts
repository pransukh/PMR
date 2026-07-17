import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, ViewChild } from "@angular/core";

@Component({
    standalone: true,
    selector: "ht-dropDownMenu",
    templateUrl: "./dropDownMenu.component.html",
    styleUrl: "./dropDownMenu.component.css",
    imports:[CommonModule]
})

class DropDownMenu {
    isMenuOpen = false;
    selectedMenuItemValue = "";
    submitting=false;
    options:any=[]

    toggleMenuBar() {
        this.isMenuOpen = !this.isMenuOpen;
    }

    selecteMenuItemFunc(menuItemValue:string) {
        this.selectedMenuItemValue = menuItemValue;
        this.toggleMenuBar();
    }


     // Grab a reference to the outermost container element
  @ViewChild('dropDownMenuContainer') dropDownMenuContainer!: ElementRef;
  // Listen to global document click events
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    // If the calendar is closed, we don't need to check anything
    if (!this.isMenuOpen) return;

    // Check if the clicked target is inside our calendar container
    const clickedInside = this.dropDownMenuContainer.nativeElement.contains(event.target);

    // If the user clicked outside, close the calendar
    if (!clickedInside) {
      this.isMenuOpen = false;
    }
  }
}

export default DropDownMenu;
