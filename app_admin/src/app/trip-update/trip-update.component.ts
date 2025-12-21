import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-trip-update',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './trip-update.component.html',
  styleUrl: './trip-update.component.css'
})
export class TripUpdateComponent implements OnInit {
  updatedTrip: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updatedTrip = history.state?.updatedTrip || null;
  }
}