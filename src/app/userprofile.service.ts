import { Injectable } from '@angular/core';

export interface Userprofile{
  name: string;
  profession: string;
}


@Injectable({
  providedIn: 'root'
})
export class UserprofileService {

  
   profilUser: Userprofile[] = [
    {name: 'Mbem Nova 1',profession: 'developpeur full stack'},
    {name: 'Mbem Nova 2',profession: 'developpeur full stack'},
    {name: 'Mbem Nova 3',profession: 'developpeur full stack'},
    {name: 'Mbem Nova 4',profession: 'developpeur full stack'},
    {name: 'Mbem Nova 5',profession: 'developpeur full stack'},
    {name: 'Mbem Nova 6',profession: 'developpeur full stack'},
    {name: 'Mbem Nova 7',profession: 'developpeur full stack'},
    {name: 'Mbem Nova 8',profession: 'developpeur full stack'},
    
  ]
  constructor() { }

  getprofilUser(): Userprofile[]{
    return this.profilUser;
  }
}
