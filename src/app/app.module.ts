import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StdFromComponent } from './shared/component/std-from/std-from.component';
import { StdTableComponent } from './shared/component/std-table/std-table.component';
import { StdDashaboardComponent } from './shared/component/std-dashaboard/std-dashaboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from "@angular/material/button"
import {MatIconModule} from "@angular/material/icon"
import {MatSnackBarModule} from "@angular/material/snack-bar"
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    AppComponent,
    StdFromComponent,
    StdTableComponent,
    StdDashaboardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    FormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
