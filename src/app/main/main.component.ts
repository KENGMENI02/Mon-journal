import { Component, Inject, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
 
import { CommonModule } from '@angular/common';
import { Userprofile, UserprofileService } from '../userprofile.service';

@Component({
  selector: 'app-main',
  imports: [RouterLink,CommonModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent implements OnInit {




constructor( private userService: UserprofileService){}
 userprofile: Userprofile[] =[];

  ngOnInit(): void {
 this.userprofile = this.userService.getprofilUser();
 console.log(this.userprofile);
  }
  

                                                             

  // profile = "/favicon.ico"

}
