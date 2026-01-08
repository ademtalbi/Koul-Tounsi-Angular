import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ContactComponent } from './contact.component';
import { CommonModule } from '@angular/common';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent, FormsModule, CommonModule]
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form fields as empty', () => {
    expect(component.name).toBe('');
    expect(component.email).toBe('');
    expect(component.message).toBe('');
    expect(component.submitted).toBeFalse();
  });

  it('should submit form when all fields are filled', () => {
    component.name = 'Test User';
    component.email = 'test@example.com';
    component.message = 'Hello!';
    
    component.submitForm();

    expect(component.submitted).toBeTrue();
    expect(component.name).toBe('');
    expect(component.email).toBe('');
    expect(component.message).toBe('');
  });

  it('should not submit form when fields are empty', () => {
    spyOn(window, 'alert'); // to check alert call
    component.submitForm();

    expect(component.submitted).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('Please fill in all fields.');
  });
});
