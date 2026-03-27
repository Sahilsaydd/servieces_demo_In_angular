import { Injectable } from '@angular/core';

export interface Product{
  id: number;
  name: string;
  price: number;

}
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() {
    console.log("Product Service Called");
   }

   getProducts(): Product[]{
     return[
      {id: 1, name: "Laptop", price: 50000},
      {id: 2, name: "Mobile", price: 20000},
      {id: 3, name: "Tablet", price: 30000}
     ]
   }
}
