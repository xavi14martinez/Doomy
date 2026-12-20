import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * Displays the account access button in the marketplace header.
 * Account visibility and navigation are managed by the parent component.
 */
@Component({
  selector: 'app-account-button',
  standalone: true,
  templateUrl: './account-button.html',
  styleUrl: './account-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountButton {
  /** Indicates whether the account sidebar is currently open. */
  expanded = input(false);

  /** Notifies the parent when the user requests account access. */
  clicked = output<void>();

  /** Emits the account access request. */
  protected openAccount(): void {
    this.clicked.emit();
  }
}
