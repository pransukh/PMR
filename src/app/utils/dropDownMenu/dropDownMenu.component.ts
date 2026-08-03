import { CommonModule } from "@angular/common";
import { Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild } from "@angular/core";

@Component({
  standalone: true,
  selector: "ht-dropDownMenu",
  templateUrl: "./dropDownMenu.component.html",
  styleUrl: "./dropDownMenu.component.css",
  imports: [CommonModule]
})

class DropDownMenu {
  isMenuOpen = false;
  selectedMenuItemValue = "";
  submitting = false;
  options: any = []
  currentSelection: string[] = [];

  @Input() menuItems!: string[];
  @Input() blockedItems!: string[];
  @Input() selectedItems!: string[];
  @Input() isMultiSelect!: boolean;

  @Output() optionsSelected = new EventEmitter<string[]>();

  @ViewChild('dropDownMenuContainer') dropDownMenuContainer!: ElementRef;
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.isMenuOpen) return;
    const clickedInside = this.dropDownMenuContainer.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.isMenuOpen = false;
    }
  }

  ngOnInit() {
    this.isMultiSelect = true;
    if(this.selectedItems.length>0){
      this.selectedMenuItemValue = this.selectedItems.join(", ");
      this.currentSelection.push(...this.selectedItems)
      this.selectedItems = [];
      this.optionsSelected.emit(this.currentSelection)
    }
  }



  toggleMenuBar() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  selecteMenuItemFunc(menuItemValue: string) {

    if (this.blockedItems?.includes(menuItemValue)) {
      return;
    }
  
    if (this.isMultiSelect) {
      
      if (this.currentSelection.includes(menuItemValue)) {
        // remove if already selected
        this.currentSelection = this.currentSelection.filter(
          item => item !== menuItemValue
        );
      } else {
        // add new selection
        this.currentSelection.push(menuItemValue);
      }
  
      this.selectedMenuItemValue = this.currentSelection.join(", ");
  
    } else {
      // Single select mode
      this.currentSelection = [menuItemValue];
      this.selectedMenuItemValue = menuItemValue;
  
      // close menu after selection
      this.isMenuOpen = false;
    }
    this.optionsSelected.emit(this.currentSelection)
  }

  isBlocked(item: string): boolean {
    return this.blockedItems?.includes(item) ?? false;
  }
  

  isSelected(item: string): boolean {
    return this.currentSelection?.includes(item);
  }
}

export default DropDownMenu;
