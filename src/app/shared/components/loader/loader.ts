import { Component, ChangeDetectionStrategy } from '@angular/core';

/**
 * Loa component to show a loading indicator
 */
@Component({
  selector: 'app-loader',
  templateUrl: './loader.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './loader.css',
})
export class Loader {}
