import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { cssDirectives } from './directives/cssHighlightDirectives';
import { hostListenerDirectives } from './directives/hostListener';
import { creditCardDirectives } from './directives/creaditCard';
import { TooltipDirective } from './directives/tooltip.directive';
import { AadhaarFormatDirective } from './directives/aadhaar-format.directive';

@NgModule({
  declarations: [
    AppComponent,
    cssDirectives,
    hostListenerDirectives,
    creditCardDirectives,
    TooltipDirective,
    AadhaarFormatDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
