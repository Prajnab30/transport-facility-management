import { Component, OnInit } from '@angular/core';
import { RideService } from '../../services/ride.service';
import { Ride } from '../../models/ride';

@Component({
  selector: 'app-ride-list',
  templateUrl: './ride-list.component.html'
})
export class RideListComponent implements OnInit {

  rides: Ride[] = [];
  filterType = '';
  filterTime = '';
  successMessage: string = '';
  errorMessage: any = '';
  activeRideId: number | null = null;

  constructor(private rideService: RideService) {
    this.rides = this.rideService.getRides();
  }

  ngOnInit(): void {
      this.successMessage = '';
      this.errorMessage = '';
  }
  applyFilter() {
    let filtered = this.rideService.getRides();

    if (this.filterType) {
      filtered = this.rideService.filterByVehicle(this.filterType);
    }

    if (this.filterTime) {
      filtered = this.rideService.filterByTime(this.filterTime);
    }

    this.rides = filtered;
  }

  book(rideId: number, employeeId: string) {
    this.successMessage = '';
    this.errorMessage = '';
    this.activeRideId = rideId;
    try {
      this.rideService.bookRide(rideId, employeeId.trim());
      this.successMessage = 'Ride booked successfully';
      this.errorMessage = '';
    } catch (error: any) {
      this.errorMessage = error.message;
    }
  }
}