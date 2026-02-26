import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { WeatherService } from '../../services/weather.service';
import { of, throwError } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let weatherServiceSpy: jasmine.SpyObj<WeatherService>;
  let router: Router;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['logout', 'getUser']);
    weatherServiceSpy = jasmine.createSpyObj('WeatherService', ['getWeather']);

    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      imports: [RouterTestingModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: WeatherService, useValue: weatherServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  it('should set username from authService on init', () => {
    authServiceSpy.getUser.and.returnValue({ username: 'Sridhar' });
    weatherServiceSpy.getWeather.and.returnValue(of({}));

    component.ngOnInit();

    expect(component.username).toBe('Sridhar');
  });

  it('should fetch weather data successfully', () => {
    authServiceSpy.getUser.and.returnValue({ username: 'User' });
    weatherServiceSpy.getWeather.and.returnValue(of({ temp: 25 }));

    component.ngOnInit();

    expect(component.weatherData).toEqual({ temp: 25 });
    expect(component.hasError).toBeFalse();
  });

  it('should set error when weather API fails', () => {
    authServiceSpy.getUser.and.returnValue({ username: 'User' });
    weatherServiceSpy.getWeather.and.returnValue(throwError(() => new Error('API Error')));

    component.ngOnInit();

    expect(component.hasError).toBeTrue();
    expect(component.errorMessage).toBe('Failed to load weather data');
  });

  it('should toggle sidebar state', () => {
    component.isSidebarCollapsed = false;
    component.toggleSidebar();
    expect(component.isSidebarCollapsed).toBeTrue();
  });

  it('should logout and navigate to login', () => {
    spyOn(router, 'navigate');

    component.logout();

    expect(authServiceSpy.logout).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

});
