import { Component } from '@angular/core';
import { ProfilComponent } from './profil/profil.component';

@Component({
  selector: 'app-root',
  imports: [ProfilComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  prenom = 'Votre Prénom';
  noteMax = 20;
  estEtudiant = true;

  nom = 'Dupont';
  email = 'prenom.nom@example.com';
  niveau = 'Débutant';
}
