import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-detail',
  imports: [CommonModule],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css'
})
export class DetailComponent {
  isclick=false;
changeName() {
  
  if(this.isclick) {
    this.nom = "Tchana";
  this.prenom = "fortune";
this.isclick=false;
  }
  else{
   this.nom = "KENGMENI";
  this.prenom = "Ange";
this.isclick=true;


  }
}

connecter: boolean = false;
role: string = "user";

nom:string="Tchana";
prenom: string="fortune";
age: number=0;
Ismajor:boolean=false;
surname1:any=42;
surname2:any="bonjour";

}
