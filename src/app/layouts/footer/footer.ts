import { Component, signal, OnInit, OnDestroy, inject, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  standalone: true,
  imports: [DatePipe]
})
export class FooterComponent implements OnInit {
  now = signal(new Date());

  constructor() {
    interval(1000)
      .pipe(
        takeUntilDestroyed(),
        map(() => new Date())
      )
      .subscribe(date => this.now.set(date));
  }

  ngOnInit() {
    this.now.set(new Date());
  }
}
