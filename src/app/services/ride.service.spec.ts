import { RideService } from './ride.service';

describe('RideService', () => {

  let service: RideService;

  beforeEach(() => {
    service = new RideService();
  });

  it('should add a ride', () => {
    service.addRide({
      employeeId: 'E1',
      vehicleType: 'Car',
      vehicleNo: 'KA01AB1234',
      vacantSeats: 2,
      time: '10:00',
      pickupPoint: 'A',
      destination: 'B'
    });

    expect(service.getRides().length).toBe(1);
  });

  it('should not allow owner to book own ride', () => {
    service.addRide({
      employeeId: 'E1',
      vehicleType: 'Car',
      vehicleNo: 'KA01AB1234',
      vacantSeats: 2,
      time: '10:00',
      pickupPoint: 'A',
      destination: 'B'
    });

    expect(() => {
      service.bookRide(1, 'E1');
    }).toThrow();
  });

  it('should reduce vacant seats when booking', () => {
    service.addRide({
      employeeId: 'E1',
      vehicleType: 'Car',
      vehicleNo: 'KA01AB1234',
      vacantSeats: 2,
      time: '10:00',
      pickupPoint: 'A',
      destination: 'B'
    });

    service.bookRide(1, 'E2');

    const ride = service.getRides()[0];
    expect(ride.vacantSeats).toBe(1);
  });

  it('should filter rides within 60 minute buffer', () => {
    service.addRide({
      employeeId: 'E1',
      vehicleType: 'Car',
      vehicleNo: 'KA01AB1234',
      vacantSeats: 2,
      time: '10:00',
      pickupPoint: 'A',
      destination: 'B'
    });

    const filtered = service.filterByTime('10:45');
    expect(filtered.length).toBe(1);
  });

});