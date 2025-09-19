import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthComponent } from './shared/components/auth/auth.component';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { TranjectionlistComponent } from './shared/components/tranjectionlist/tranjectionlist.component';
import { SummarycardComponent } from './shared/components/summarycard/summarycard.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { MaterialModule } from './shared/material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FormComponent } from './shared/components/form/form.component';
import { ShowImgComponent } from './shared/components/show-img/show-img.component';
import { HttpClientModule } from '@angular/common/http';
import { FilterComponent } from './shared/components/filter/filter.component';
import { GetconfirmComponent } from './shared/components/getconfirm/getconfirm.component';

@NgModule({
  declarations: [
    AppComponent,
    AuthComponent,
    DashboardComponent,
    TranjectionlistComponent,
    SummarycardComponent,
    NavbarComponent,
    FormComponent,
    ShowImgComponent,
    FilterComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
