import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Displays a loading indicator.
 */
@Component({
  selector: 'app-loader',
  templateUrl: './loader.html',
  styleUrl: './loader.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Loader {
  /** Message displayed alongside the loading indicator. */
  message = input<string>('Cargando...');
}
