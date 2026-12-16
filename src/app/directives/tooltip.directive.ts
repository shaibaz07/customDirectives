import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, HostListener, Inject, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTooltip]'
})
export class TooltipDirective implements OnDestroy {
  private tooltipElement: HTMLElement | null = null;

  constructor(
    private readonly elementRef: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) { }

  @HostListener('mouseenter')
  @HostListener('focus')
  showTooltip(): void {
    const tooltipText = this.elementRef.nativeElement.getAttribute('appTooltip')?.trim();
    if (!tooltipText || this.tooltipElement) {
      return;
    }

    const tooltip = this.renderer.createElement('div') as HTMLElement;
    this.renderer.addClass(tooltip, 'app-tooltip');
    this.renderer.setAttribute(tooltip, 'role', 'tooltip');
    this.renderer.setProperty(tooltip, 'textContent', tooltipText);
    this.renderer.setStyle(tooltip, 'position', 'fixed');
    this.renderer.setStyle(tooltip, 'z-index', '10000');
    this.renderer.setStyle(tooltip, 'pointer-events', 'none');

    this.renderer.appendChild(this.document.body, tooltip);
    this.tooltipElement = tooltip;
    this.positionTooltip(tooltip);
  }

  @HostListener('mouseleave')
  @HostListener('blur')
  hideTooltip(): void {
    this.removeTooltip();
  }

  ngOnDestroy(): void {
    this.removeTooltip();
  }

  private positionTooltip(tooltip: HTMLElement): void {
    const hostRect = this.elementRef.nativeElement.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const isRightPosition =
      this.elementRef.nativeElement.getAttribute('tooltipPosition')?.trim().toLowerCase() === 'right';
    const left = isRightPosition
      ? hostRect.right + 8
      : hostRect.left + (hostRect.width - tooltipRect.width) / 2;
    const top = isRightPosition
      ? hostRect.top + (hostRect.height - tooltipRect.height) / 2
      : Math.max(8, hostRect.top - tooltipRect.height - 8);

    this.renderer.setStyle(tooltip, 'left', `${left}px`);
    this.renderer.setStyle(tooltip, 'top', `${top}px`);
  }

  private removeTooltip(): void {
    if (!this.tooltipElement) {
      return;
    }

    const parent = this.renderer.parentNode(this.tooltipElement);
    if (parent) {
      this.renderer.removeChild(parent, this.tooltipElement);
    }
    this.tooltipElement = null;
  }
}
