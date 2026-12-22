import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BrowserStorageService } from './browser-storage.service';

describe('BrowserStorageService', () => {
  let service: BrowserStorageService;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [BrowserStorageService, { provide: PLATFORM_ID, useValue: 'browser' }],
    });

    service = TestBed.inject(BrowserStorageService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return null when the key does not exist', () => {
    expect(service.get('missing-key')).toBeNull();
  });

  it('should parse and return a stored JSON value', () => {
    localStorage.setItem('test-key', JSON.stringify({ name: 'Doomy', enabled: true }));

    expect(service.get('test-key')).toEqual({
      name: 'Doomy',
      enabled: true,
    });
  });

  it('should return null when the stored value is invalid JSON', () => {
    localStorage.setItem('test-key', '{invalid-json');

    expect(service.get('test-key')).toBeNull();
  });

  it('should store values as JSON', () => {
    const value = { name: 'Doomy', enabled: true };

    service.set('test-key', value);

    expect(localStorage.getItem('test-key')).toBe(JSON.stringify(value));
  });

  it('should return null when localStorage.getItem throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(service.get('test-key')).toBeNull();
  });

  it('should not throw when localStorage.setItem throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(() => service.set('test-key', { value: true })).not.toThrow();
  });

  it('should return null when running outside the browser', () => {
    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [BrowserStorageService, { provide: PLATFORM_ID, useValue: 'server' }],
    });

    const serverService = TestBed.inject(BrowserStorageService);

    expect(serverService.get('test-key')).toBeNull();
  });

  it('should not write values when running outside the browser', () => {
    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [BrowserStorageService, { provide: PLATFORM_ID, useValue: 'server' }],
    });

    const serverService = TestBed.inject(BrowserStorageService);
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

    serverService.set('test-key', { value: true });

    expect(setItemSpy).not.toHaveBeenCalled();
  });
});
