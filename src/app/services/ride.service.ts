import { Injectable } from '@angular/core';
import { Ride } from '../models/ride';

@Injectable({
  providedIn: 'root'
})
export class RideService {

  private rides: Ride[] = [];
  private idCounter = 1;

  getRides(): Ride[] {
    return this.rides;
  }

  addRide(ride: Omit<Ride, 'id' | 'bookedEmployees'>) {

    const employeeExists = this.rides.some(r => r.employeeId === ride.employeeId);
    if (employeeExists) {
      throw new Error('Employee already added a ride.');
    }

    const newRide: Ride = {
      ...ride,
      id: this.idCounter++,
      bookedEmployees: []
    };

    this.rides.push(newRide);
  }

  bookRide(rideId: number, employeeId: string) {

    const ride = this.rides.find(r => r.id === rideId);
    if (!ride) return;

    if (ride.employeeId === employeeId) {
      throw new Error('Owner cannot book own ride.');
    }

    if (ride.bookedEmployees.includes(employeeId)) {
      throw new Error('Employee already booked this ride.');
    }

    if (ride.vacantSeats <= 0) {
      throw new Error('No seats available.');
    }

    ride.bookedEmployees.push(employeeId);
    ride.vacantSeats--;
  }

  filterByVehicle(vehicleType: string): Ride[] {
    return this.rides.filter(r => r.vehicleType === vehicleType);
  }

  filterByTime(selectedTime: string): Ride[] {

    const selected = this.convertToMinutes(selectedTime);

    return this.rides.filter(ride => {
      const rideTime = this.convertToMinutes(ride.time);
      return Math.abs(rideTime - selected) <= 60;
    });
  }

  private convertToMinutes(time: string): number {
    const [hour, min] = time.split(':').map(Number);
    return hour * 60 + min;
  }
}