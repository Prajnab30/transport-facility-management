import { Component, OnInit } from '@angular/core';
// import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RideService } from '../../services/ride.service';

@Component({
  selector: 'app-add-ride',
  templateUrl: './add-ride.component.html'
})
export class AddRideComponent {

  constructor(private fb: FormBuilder, private rideService: RideService) {}

  rideForm = this.fb.group({
    employeeId: ['', Validators.required],
    vehicleType: ['Car', Validators.required],
    vehicleNo: ['', Validators.required],
    vacantSeats: [1, [Validators.required, Validators.min(1)]],
    time: ['', Validators.required],
    pickupPoint: ['', Validators.required],
    destination: ['', Validators.required]
  });

  submit() {
    if (this.rideForm.invalid) return;

    this.rideService.addRide(this.rideForm.value as any);
    this.rideForm.reset();
  }
}