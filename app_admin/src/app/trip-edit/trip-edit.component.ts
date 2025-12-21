import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { trips as tripData } from '../data/trips';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './trip-edit.component.html',
  styleUrl: './trip-edit.component.css'
})
export class TripEditComponent implements OnInit {
  trip: any = null;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code');
    this.trip = tripData.find((t: any) => t.code === code) || null;
  }

  save(): void {
    if (!this.trip) return;

    this.router.navigate(['/update'], {
      state: { updatedTrip: this.trip }
    });
  }
}