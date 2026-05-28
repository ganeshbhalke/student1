import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StdFromComponent } from './std-from.component';

describe('StdFromComponent', () => {
  let component: StdFromComponent;
  let fixture: ComponentFixture<StdFromComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StdFromComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StdFromComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
