import { Directive, HostListener, OnInit } from "@angular/core";



@Directive({
    selector: '[creditCard]'
})

export class creditCardDirectives implements OnInit{

     constructor(){ }

     ngOnInit(): void {

     }


    @HostListener('input', ['$event'])
    creditCard(eve: Event){
        let input = (eve.target as HTMLInputElement)

        let replaceVal = input.value.replace(/\D/g, '')

        let value = replaceVal.substring(0,16)

        let arr = []

        for(let i =0; i < value.length; i += 4 ){
            arr.push(value.slice(i, i+4))
        }

        return input.value = arr.join(' ')


    }
}