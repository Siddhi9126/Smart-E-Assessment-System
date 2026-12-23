import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DigitalVita } from './digital-vita';

describe('DigitalVita', () => {
  let component: DigitalVita;
  let fixture: ComponentFixture<DigitalVita>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DigitalVita],
    }).compileComponents();

    fixture = TestBed.createComponent(DigitalVita);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
