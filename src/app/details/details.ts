import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product';
import { Api } from '../api';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.scss',
})
export class Details {
  constructor(private router : ActivatedRoute,  private cdr : ChangeDetectorRef, private api : Api){
    this,router.params.subscribe(data =>{
      this.selectedId = data["id"]
     
    })
        
  }
  
  ngOnIniti(){
    console.log(this.selectedId);
    this.api.getProducts(`products/id/${this.selectedId}`).subscribe({
      next:((resp:any)=>{
        console.log(resp);
        this.product = resp
        this.cdr.detectChanges()
      })
    })
    
  }

  selectedId: string = ""


   product : Product = new Product()




}






