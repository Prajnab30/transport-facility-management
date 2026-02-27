import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RideListComponent } from './ride-list.component';
import { RideService } from '../../services/ride.service';
import { Ride } from '../../models/ride';

describe('RideListComponent', () => {

  let component: RideListComponent;
  let fixture: ComponentFixture<RideListComponent>;
  let rideServiceSpy: jasmine.SpyObj<RideService>;

  const mockRides: Ride[] = [
    {
      id: 1,
      employeeId: 'E1',
      vehicleType: 'Car',
      vehicleNo: 'KA01',
      vacantSeats: 2,
      time: '10:00',
      pickupPoint: 'A',
      destination: 'B',
      bookedEmployees: []
    },
    {
      id: 2,
      employeeId: 'E2',
      vehicleType: 'Bike',
      vehicleNo: 'KA02',
      vacantSeats: 1,
      time: '11:00',
      pickupPoint: 'C',
      destination: 'D',
      bookedEmployees: []
    }
  ];

  beforeEach(async () => {

    rideServiceSpy = jasmine.createSpyObj('RideService', [
      'getRides',
      'filterByVehicle',
      'filterByTime',
      'bookRide'
    ]);

    await TestBed.configureTestingModule({
      declarations: [RideListComponent],
      imports: [FormsModule],
      providers: [
        { provide: RideService, useValue: rideServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RideListComponent);
    component = fixture.componentInstance;
  });

  it('should load rides on creation', () => {
    rideServiceSpy.getRides.and.returnValue(mockRides);

    component = new RideListComponent(rideServiceSpy);
    expect(component.rides.length).toBe(2);
  });

  it('should filter rides by vehicle type', () => {

    rideServiceSpy.getRides.and.returnValue(mockRides);
    rideServiceSpy.filterByVehicle.and.returnValue([mockRides[0]]);

    component.filterType = 'Car';
    component.applyFilter();

    expect(rideServiceSpy.filterByVehicle).toHaveBeenCalledWith('Car');
    expect(component.rides.length).toBe(1);
  });

  it('should filter rides by time', () => {

    rideServiceSpy.getRides.and.returnValue(mockRides);
    rideServiceSpy.filterByTime.and.returnValue([mockRides[1]]);

    component.filterTime = '11:00';
    component.applyFilter();

    expect(rideServiceSpy.filterByTime).toHaveBeenCalledWith('11:00');
    expect(component.rides.length).toBe(1);
  });

  it('should book ride successfully', () => {

    rideServiceSpy.bookRide.and.callFake(() => {});

    component.book(1, 'E3');

    expect(component.activeRideId).toBe(1);
    expect(component.successMessage).toBe('Ride booked successfully');
    expect(component.errorMessage).toBe('');
    expect(rideServiceSpy.bookRide).toHaveBeenCalledWith(1, 'E3');
  });

  it('should set error message when booking fails', () => {

    rideServiceSpy.bookRide.and.throwError('No seats available');

    component.book(1, 'E3');

    expect(component.activeRideId).toBe(1);
    expect(component.errorMessage).toBe('No seats available');
    expect(component.successMessage).toBe('');
  });

});