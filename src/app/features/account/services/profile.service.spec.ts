import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';

import { DEMO_USER_PROFILE, type UserProfile } from '../models/user-profile';
import { ProfileService } from './profile.service';

describe('ProfileService', () => {
  let service: ProfileService;

  const createProfile = (): UserProfile => ({
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex@example.com',
    phone: '600123456',
    address: {
      fullName: 'Alex Morgan',
      street: 'Main Street 12',
      city: 'Barcelona',
      postalCode: '08001',
      province: 'Barcelona',
      phone: '600123456',
    },
  });

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }],
    });

    service = TestBed.inject(ProfileService);
  });

  afterEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with the demo customer profile', () => {
    expect(service.profile()).toEqual(DEMO_USER_PROFILE);
  });

  it('should update the customer profile', () => {
    const profile = createProfile();

    service.updateProfile(profile);

    expect(service.profile()).toEqual(profile);
  });

  it('should persist the updated profile in local storage', () => {
    const profile = createProfile();

    service.updateProfile(profile);

    expect(JSON.parse(localStorage.getItem('doomy-profile') ?? '{}')).toEqual(profile);
  });

  it('should restore a previously saved profile', () => {
    const profile = createProfile();

    localStorage.setItem('doomy-profile', JSON.stringify(profile));

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }],
    });

    const restoredService = TestBed.inject(ProfileService);

    expect(restoredService.profile()).toEqual(profile);
  });

  it('should fall back to the demo profile when stored data is malformed', () => {
    localStorage.setItem('doomy-profile', JSON.stringify({ firstName: 123 }));

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }],
    });

    const restoredService = TestBed.inject(ProfileService);

    expect(restoredService.profile()).toEqual(DEMO_USER_PROFILE);
  });

  it('should derive the full customer name', () => {
    service.updateProfile(createProfile());

    expect(service.fullName()).toBe('Alex Morgan');
  });

  it('should derive avatar initials', () => {
    service.updateProfile(createProfile());

    expect(service.initials()).toBe('AM');
  });

  it('should derive initials from the demo customer profile by default', () => {
    expect(service.initials()).toBe('LF');
  });

  it('should trim profile values before persisting them', () => {
    const profile = createProfile();

    profile.firstName = '  Alex  ';
    profile.email = '  alex@example.com  ';

    service.updateProfile(profile);

    expect(service.profile().firstName).toBe('Alex');
    expect(service.profile().email).toBe('alex@example.com');
  });
});
