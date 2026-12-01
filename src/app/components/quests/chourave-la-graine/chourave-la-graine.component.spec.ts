import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChouraveLaGraineComponent } from './chourave-la-graine.component';

describe('ChouraveLaGraineComponent', () => {
  let component: ChouraveLaGraineComponent;
  let fixture: ComponentFixture<ChouraveLaGraineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChouraveLaGraineComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ChouraveLaGraineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
