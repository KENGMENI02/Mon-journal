import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecompositionComponent } from './decomposition.component';

describe('DecompositionComponent', () => {
  let component: DecompositionComponent;
  let fixture: ComponentFixture<DecompositionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecompositionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DecompositionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
