import { Routes } from '@angular/router';
import { TripListingComponent } from './trip-listing/trip-listing.component';
import { AddTripComponent } from './add-trip/add-trip.component';
import { TripEditComponent } from './trip-edit/trip-edit.component';
import { TripUpdateComponent } from './trip-update/trip-update.component';

export const routes: Routes = [
  { path: '', component: TripListingComponent },
  { path: 'add', component: AddTripComponent },
  { path: 'edit/:code', component: TripEditComponent },
  { path: 'update', component: TripUpdateComponent }
];