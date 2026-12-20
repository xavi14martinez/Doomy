import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AlertMessage } from '../../shared/components/alert-message/alert-message';
import { StoreFooter } from '../store-footer/store-footer';
import { StoreHeader } from '../store-header/store-header';

/**
 * Provides the shared layout for public marketplace pages.
 */
@Component({
  selector: 'app-store-layout',
  standalone: true,
  imports: [RouterOutlet, AlertMessage, StoreHeader, StoreFooter],
  templateUrl: './store-layout.html',
  styleUrl: './store-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreLayout {}
