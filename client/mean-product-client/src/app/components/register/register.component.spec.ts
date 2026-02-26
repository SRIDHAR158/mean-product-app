import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { RegisterComponent } from './register.component';
import { AuthService } from '../../services/auth.service';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['register']);

    await TestBed.configureTestingModule({
      declarations: [RegisterComponent],
      imports: [
        ReactiveFormsModule,
        FormsModule,
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    spyOn(router, 'navigate');

    fixture.detectChanges();
  });

  it('should create register component', () => {
    expect(component).toBeTruthy();
  });

  it('should not call register if form is invalid', () => {
    component.registerForm.setValue({
      username: '',
      password: '',
    });

    component.onSubmit();

    expect(authServiceSpy.register).not.toHaveBeenCalled();
  });

  it('should call authService.register on submit', () => {
    component.registerForm.setValue({
      username: 'testuser',
      password: '123456',
    });

    authServiceSpy.register.and.returnValue(
      of({ message: 'User registered successfully' })
    );

    component.onSubmit();

    expect(authServiceSpy.register).toHaveBeenCalledWith({
      username: 'testuser',
      password: '123456',
    });
  });

  it('should navigate to login on successful registration', fakeAsync(() => {
    component.registerForm.setValue({
      username: 'testuser',
      password: '123456',
    });

    authServiceSpy.register.and.returnValue(
      of({ message: 'User registered successfully' })
    );

    component.onSubmit();

    // simulate passage of 1500ms
    tick(1500);

    expect(component.success).toBe('User registered successfully');
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  }));

  it('should show error message when registration fails', () => {
    component.registerForm.setValue({
      username: 'existing',
      password: '123456',
    });

    const errorResponse = {
      error: { message: 'User already exists' }
    };

    authServiceSpy.register.and.returnValue(
      throwError(() => errorResponse)
    );

    component.onSubmit();

    expect(component.error).toBe('User already exists');
    expect(router.navigate).not.toHaveBeenCalled();
  });
});