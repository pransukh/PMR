import { Component, EventEmitter, Input, Output } from "@angular/core";
import { Subject, debounceTime, distinctUntilChanged } from "rxjs";

@Component({
    standalone: true,
    selector: "ht-inputField",
    templateUrl: "./inputField.component.html",
    styleUrl: "./inputField.component.css"
})
class InputField {

    @Input() label: string = "";
    @Output() emitInputValue = new EventEmitter<string>();

    inputValue = "";

    private inputSubject = new Subject<string>();

    constructor() {
        this.inputSubject
            .pipe(
                debounceTime(2000),       
                distinctUntilChanged()
            )
            .subscribe(value => {
                this.emitInputValue.emit(value);
            });
    }

    onInputChange(value: string) {
        this.inputValue = value;
        this.inputSubject.next(value);
    }
}

export default InputField;