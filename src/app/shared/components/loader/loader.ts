import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Displays a loading indicator.
 */
@Component({
  selector: 'app-loader',
  templateUrl: './loader.html',
  styleUrl: './loader.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Loader {}
