import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StdDashaboardComponent } from './std-dashaboard.component';

describe('StdDashaboardComponent', () => {
  let component: StdDashaboardComponent;
  let fixture: ComponentFixture<StdDashaboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StdDashaboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StdDashaboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
