import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripUpdate } from './trip-update';

describe('TripUpdate', () => {
  let component: TripUpdate;
  let fixture: ComponentFixture<TripUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TripUpdate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
