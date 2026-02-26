import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.css']
})
export class OrderFormComponent {

  orderForm!: FormGroup;
  orderId!: string;

  users: any[] = [];
  products: any[] = [];

  constructor(
    private fb: FormBuilder,
    private orderService: OrderService,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.orderForm = this.fb.group({
      userId: [''],
      productIds: [[]],
      totalAmount: ['']
    });

    this.orderId = this.route.snapshot.params['id'];

    // Load dropdown data first
    Promise.all([this.loadUsers(), this.loadProducts()]).then(() => {
      if (this.orderId) {
        this.orderService.getOrderById(this.orderId)
          .subscribe((res: any) => {
            const order = res;
            console.log("order => ", order.productIds);

            this.orderForm.patchValue({
              userId: order.userId,
              // 🔥 convert ObjectIds to string for multi-select
              productIds: order.productIds.map((id: any) => id.toString()),
              totalAmount: order.totalAmount
            });
          });
      }
    });
  }

  loadUsers(): Promise<void> {
    return new Promise((resolve) => {
      this.http.get<any[]>('http://localhost:3000/api/users')
        .subscribe(res => {
          this.users = res;
          resolve();
        });
    });
  }

  loadProducts(): Promise<void> {
    return new Promise((resolve) => {
      this.http.get<any[]>('http://localhost:3000/api/products')
        .subscribe(res => {
          this.products = res;
          resolve();
        });
    });
  }

  onSubmit() {
    if (this.orderId) {
      this.orderService.updateOrder(this.orderId, this.orderForm.value)
        .subscribe(() => this.router.navigate(['/dashboard/orders']));
    } else {
      this.orderService.createOrder(this.orderForm.value)
        .subscribe(() => this.router.navigate(['/dashboard/orders']));
    }
  }
}
