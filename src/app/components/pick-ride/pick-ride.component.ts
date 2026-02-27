import { Component, Input } from '@angular/core';
import { RideService } from '../../services/ride.service';

@Component({
  selector: 'app-pick-ride',
  templateUrl: './pick-ride.component.html',
  styleUrls: ['./pick-ride.component.css']
})
export class PickRideComponent {

  @Input() rideId!: number;

  employeeId: string = '';
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private rideService: RideService) {}

  bookRide() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.employeeId.trim()) {
      this.errorMessage = 'Employee ID is required';
      return;
    }

    try {
      this.rideService.bookRide(this.rideId, this.employeeId.trim());
      this.successMessage = 'Ride booked successfully';
      this.employeeId = '';
    } catch (error: any) {
      this.errorMessage = error.message;
    }
  }
}