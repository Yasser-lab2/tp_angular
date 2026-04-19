import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.css'
})
export class ProfilComponent {
  nom = 'Dupont';
  prenom = 'Alice';
  email = 'alice.dupont@example.com';
  niveau = 'Débutant';
}
