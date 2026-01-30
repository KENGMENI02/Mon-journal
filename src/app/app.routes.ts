import { Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { DetailComponent } from './detail/detail.component';
import { DecompositionComponent } from './decomposition/decomposition.component';
import { HeadComponent } from './head/head.component';
import { HeroComponent } from './hero/hero.component';

export const routes: Routes = [
    // {
    //     path:'',
    //     redirectTo: 'principal',
    //     pathMatch:'full',
    // },
    // {
    //     path: 'principal',
    //     component: MainComponent
    // },
    // {
    //     path: 'detail',
    //     component: DetailComponent
    // }
    {
        path:'',
        redirectTo: 'principal',
        pathMatch: 'full',
    },
    {
        path:'info',
        component: DecompositionComponent,
    },
    {
        path:'principal',
        component: HeroComponent,
    }
];

