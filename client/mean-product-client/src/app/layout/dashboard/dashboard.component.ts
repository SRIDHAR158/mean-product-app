import { WeatherService } from './../../services/weather.service';
import { AuthService } from 'src/app/services/auth.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  constructor(
    private router: Router,
    private authService: AuthService,
    private weatherService: WeatherService
  ) {

  }

  isSidebarCollapsed = false;

  username: string = '';

  weatherData: any;
  errorMessage = '';
  hasError = false;

  ngOnInit(): void {
    const user = this.authService.getUser();
    this.username = user?.username || 'User';

    this.fetchWeather("Bangalore");
  }

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  fetchWeather(city: string) {
    this.weatherService.getWeather(city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.errorMessage = " ";
        this.hasError = false;
      },
      error: (error) => {
        console.log(error);
        this.errorMessage = 'Failed to load weather data';
        this.hasError = true;
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
