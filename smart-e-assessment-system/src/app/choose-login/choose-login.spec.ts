import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChooseLogin } from './choose-login';

describe('ChooseLogin', () => {
  let component: ChooseLogin;
  let fixture: ComponentFixture<ChooseLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChooseLogin],
    }).compileComponents();

    fixture = TestBed.createComponent(ChooseLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
