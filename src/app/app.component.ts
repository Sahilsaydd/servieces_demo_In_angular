import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product, ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  productData:Product[] =[];
constructor(private productService: ProductService){


}

getProductData(){
  this.productData = this.productService.getProducts();
  console.log(this.productData);

}

}
