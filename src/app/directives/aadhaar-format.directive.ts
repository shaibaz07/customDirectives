import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAadhaarFormat]'
})
export class AadhaarFormatDirective {
  constructor(
    private readonly elementRef: ElementRef<HTMLInputElement>,
    private readonly renderer: Renderer2
  ) { }

  @HostListener('input', ['$event'])
  formatAadhaar(_event: Event): void {
    const input = this.elementRef.nativeElement;
    const digits = input.value.replace(/\D/g, '').slice(0, 12);
    const formattedValue = digits.match(/.{1,4}/g)?.join(' ') ?? '';

    this.renderer.setProperty(input, 'value', formattedValue);

    if (digits.length === 12) {
      this.renderer.setStyle(input, 'border-color', '#198754');
      this.renderer.setStyle(input, 'box-shadow', '0 0 0 0.2rem rgba(25, 135, 84, 0.2)');
    } else {
      this.renderer.removeStyle(input, 'border-color');
      this.renderer.removeStyle(input, 'box-shadow');
    }
  }
}
