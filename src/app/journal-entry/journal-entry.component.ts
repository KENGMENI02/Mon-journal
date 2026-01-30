import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-journal-entry',
  imports: [CommonModule,FormsModule],
  templateUrl: './journal-entry.component.html',
  styleUrl: './journal-entry.component.css'
})
export class JournalEntryComponent implements OnInit {
// Authentification
  isLoggedIn: boolean = false;
  username: string = 'Utilisateur';

  // Date actuelle
  currentDate: Date = new Date();

  // Données du formulaire
  // journalData: JournalData = {
  //   mood: '',
  //   activity: '',
  //   reflection: '',
  //   date: new Date()
  // };
 
  // options de selection
moods = [
  {emoji: '🙂',label:'Content',value:"happy"},
  {emoji: '😑',label:'Neutre',value:"neutral"},
  {emoji: '😪',label:'Triste',value:"sad"},
  {emoji: '😎',label:'Energetique',value:"energetic"},
  {emoji: '😴',label:'Fatigué',value:"tired"},
  {emoji: '😠',label:'En colere',value:"angry"},

]

// Humeur sélectionnée
  selectedMood: string = '';
  activity: string = '';
  reflection: string ='';

  // Placeholders
  activityPlaceholder: string = 'Ex: Réunion importante, Sport...';
reflectionPlaceholder: string = "Ex: J'ai appris à déléguer";

  // États du formulaire
  isSubmitting: boolean = false;
  showSuccessMessage: boolean = false;
  showCharCount: boolean = false;
  buttonText: string = 'Sauvegarder';
showCounter: boolean = false;
  ngOnInit(){
    // Simuler une connexion automatique
     this.isLoggedIn = true;
  }

  // Vérifier le statut de connexion
  // checkLoginStatus(): void {
  //   // Simuler une vérification (dans un vrai projet, vérifier le token, etc.)
   
  //   this.username = 'Utilisateur';
  // }

// Gérer la connexion
  login(){
    this.isLoggedIn = true;
    this.username = 'Utilisateur';
  }

  // Sélectionner une humeur
  selectMood(mood: string) {
    this.selectedMood = mood;
   console.log("humeur selectionnee:", mood);
  }

  // Événement focus sur la réflexion
  // onReflectionFocus(): void {
  //   this.showCharCount = true;
  // }

   // Événement blur sur la réflexion
  // onReflectionBlur(): void {
  //   this.showCharCount = false;
  // }

  // Valider le formulaire
  isFormValid(): boolean {
    // verifier que tous les champs sont remplis
    if(this.selectedMood === ''){
      return false;
    }
    if(this.activity.trim() === ''){
      return false;
    }
    if(this.reflection.trim() === ''){
      return false;
    }
    return true;
  }

   // Soumettre le formulaire
  saveEntry() {
    if (!this.isFormValid()) {
      alert('veuillez remplir tous les champs');
      return;
    }

    // changer l'etat du boutton 
    this.isSubmitting = true;
      this.buttonText = 'Enregistrement...';

      setTimeout(() => {
        //asfficher les donnees dans la console
        console.log('=== Données du journal===');
        console.log('Humeur sélectionnée:', this.selectedMood);
        console.log('activite:', this.activity);
        console.log('Reflexion:', this.reflection);
        console.log('Date:', this.currentDate);

        //Reinitialiser l'etat du bouton
        this.isSubmitting = false;
        this.buttonText = 'Sauvegarder';
        this.showSuccessMessage = true;

        // Masquer le message après 3 secondes
        setTimeout(() => {
          this.showSuccessMessage = false;
          // this.resetForm();
        }, 3000);
      }, 1500);
    }
  }
  //    
      
  
  
  // Réinitialiser le formulaire
  // resetForm(): void {
  //   this.journalData = {
  //     mood: '',
  //     activity: '',
  //     reflection: '',
  //     date: new Date()
  //   };
  //   this.selectedMood = '';
  // }













  
  
  
 

 