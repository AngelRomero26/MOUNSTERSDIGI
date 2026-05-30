import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { MounstersComponent } from './components/mounsters/mounsters.component';
import { MounsterServices } from './services/mounsters.service';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    MounstersComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [
    MounsterServices
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
