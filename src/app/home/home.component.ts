import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Card = {
  img: string;
  title: string;
  location: string;
  rating?: number;
  pricePerNight: number; // en XOF / EUR juste pour l’affichage
  dates?: string;
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  // Images placeholders (tu peux remplacer par tes propres URLs)
  populaireMbour: Card[] = [
    {
      img: 'https://picsum.photos/seed/paris1/600/400',
      title: 'Studio cosy proche plage',
      location: 'Mbour',
      rating: 4.86,
      pricePerNight: 28000,
      dates: '12–17 sept.',
    },
    {
      img: 'https://picsum.photos/seed/paris3/600/400',
      title: 'Villa familiale avec jardin',
      location: 'Mbour',
      rating: 4.72,
      pricePerNight: 52000,
      dates: '1–6 oct.',
    },
    {
      img: 'https://picsum.photos/seed/mbour3/600/400',
      title: 'Appartement lumineux centre-ville',
      location: 'Mbour',
      rating: 4.65,
      pricePerNight: 35000,
      dates: '22–26 août',
    },
    {
      img: 'https://picsum.photos/seed/mbour4/600/400',
      title: 'Bungalow bord de mer',
      location: 'Mbour',
      rating: 4.93,
      pricePerNight: 61000,
      dates: '5–9 sept.',
    },
  ];

  prochainParis: Card[] = [
    {
      img: 'https://picsum.photos/seed/paris1/600/400',
      title: 'Charmant 2 pièces – Marais',
      location: 'Paris',
      rating: 4.81,
      pricePerNight: 120,
      dates: '3–7 oct.',
    },
    {
      img: 'https://picsum.photos/seed/paris2/600/400',
      title: 'Studio moderne – République',
      location: 'Paris',
      rating: 4.67,
      pricePerNight: 98,
      dates: '10–14 oct.',
    },
    {
      img: 'https://picsum.photos/seed/paris3/600/400',
      title: 'Loft design – Canal St-Martin',
      location: 'Paris',
      rating: 4.9,
      pricePerNight: 180,
      dates: '18–22 oct.',
    },
    {
      img: 'https://picsum.photos/seed/paris4/600/400',
      title: 'Duplex lumineux – Montmartre',
      location: 'Paris',
      rating: 4.75,
      pricePerNight: 150,
      dates: '25–29 oct.',
    },
  ];

  abidjan: Card[] = [
    {
      img: 'https://picsum.photos/seed/abj1/600/400',
      title: 'Appartement Plateau, vue lagune',
      location: 'Abidjan',
      rating: 4.7,
      pricePerNight: 75,
      dates: '8–12 sept.',
    },
    {
      img: 'https://picsum.photos/seed/abj2/600/400',
      title: 'Cocody – 3 chambres, terrasse',
      location: 'Abidjan',
      rating: 4.82,
      pricePerNight: 95,
      dates: '14–18 sept.',
    },
    {
      img: 'https://picsum.photos/seed/abj3/600/400',
      title: 'Riviera – Studio premium',
      location: 'Abidjan',
      rating: 4.6,
      pricePerNight: 55,
      dates: '20–24 sept.',
    },
    {
      img: 'https://picsum.photos/seed/abj4/600/400',
      title: 'Marcory – Duplex chic',
      location: 'Abidjan',
      rating: 4.78,
      pricePerNight: 110,
      dates: '26–30 sept.',
    },
  ];
}
