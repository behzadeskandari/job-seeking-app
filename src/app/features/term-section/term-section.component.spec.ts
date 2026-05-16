import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermSectionComponent } from './term-section.component';

describe('TermSectionComponent', () => {
  let component: TermSectionComponent;
  let fixture: ComponentFixture<TermSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TermSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
