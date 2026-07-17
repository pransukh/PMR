import { Component, Input } from "@angular/core";

@Component({
    standalone: true,
    selector: "ht-inputField",
    templateUrl: "./inputField.component.html",
    styleUrl: "./inputField.component.css"
})

class InputField {
    @Input() label: any;
    inputValue: string = "";
}

export default InputField;
