import { style } from "@angular/animations";
import { Directive, ElementRef, HostBinding } from "@angular/core";




@Directive({
    selector:'[cssHighLighter]'
})
export class cssDirectives{

    constructor( private _elementRef : ElementRef<HTMLParagraphElement>){}

    ngOnInit(): void{

        let para = this._elementRef.nativeElement.innerText;
        let textChange = para.toLowerCase()
        this._elementRef.nativeElement.innerText = textChange
        
    }

    @HostBinding('style')
        style = {
            backgroundColor : 'purple',
            border: '2px solid red',
            padding: '8px'
        }
}