import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {

  productForm!: FormGroup;
  productId!: string;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: [''],
      price: [''],
      description: ['']
    });

    this.productId = this.route.snapshot.params['id'];

    // 🔥 Load product if edit mode
    if (this.productId) {
      this.productService.getProductById(this.productId)
        .subscribe((product) => {
          this.productForm.patchValue(product);
        });
    }

  }

  onSubmit() {
    if (this.productId) {
      this.productService.updateProduct(this.productId, this.productForm.value)
        .subscribe(() => this.router.navigate(['/dashboard/products']));
    } else {
      this.productService.createProduct(this.productForm.value)
        .subscribe(() => this.router.navigate(['/dashboard/products']));
    }
  }
}
