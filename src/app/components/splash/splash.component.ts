import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-splash',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './splash.component.html',
  styleUrls: ['./splash.component.css']
})
export class SplashComponent implements OnInit {
  @Output() complete = new EventEmitter<void>();

  ngOnInit() {
    // Simula um tempo de splash screen (3 segundos)
    setTimeout(() => {
      this.complete.emit();
    }, 3000);
  }
}