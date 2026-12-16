import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from "@angular/core";


@Directive({
    selector: '[hostListener]'
})
export class hostListenerDirectives implements OnInit {

    constructor(private _elementRef: ElementRef<HTMLParagraphElement>,
        private _renderer: Renderer2
    ){}

    ngOnInit(): void{}

    @HostListener('mouseover', ['$event'])
        onmouseover(eve: Event){
            let ele = eve.target as HTMLParagraphElement
            this._renderer.setStyle( ele,'backgroundColor','green')
        }

        @HostListener('mouseleave', ['$event'])
        onmouseleave(eve: Event){
            let ele = eve.target as HTMLParagraphElement
            this._renderer.setStyle(ele, 'backgroundColor', 'thistle')
        }
    
}