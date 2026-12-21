import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Displays the shared marketplace footer.
 */
@Component({
  selector: 'app-store-footer',
  standalone: true,
  templateUrl: './store-footer.html',
  styleUrl: './store-footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreFooter {}
