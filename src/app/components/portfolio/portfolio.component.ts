import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  hoveredIndex :number |null = null;
  popupVisible = false;
  selectedImage: string | null = null;
  imgs = [
    './images/port1.png',
    './images/port2.png',
    './images/port3.png',
    './images/port1.png',
    './images/port2.png',
    './images/port3.png',
  ];

  openImage(img:string):void {
    this.selectedImage = img;
    this.popupVisible = true;
  }

  closePopup() {
    this.popupVisible = false;
  }
}
