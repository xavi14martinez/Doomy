import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';

/**
 * Tipos de aviso disponibles.
 * Cada tipo determina la apariencia visual y el nivel de prioridad accesible.
 */
export type AlertType = 'info' | 'success' | 'warning' | 'error';

/**
 * Displays a message with an optional title and close button.
 */
@Component({
  selector: 'app-alert-message',
  templateUrl: './alert-message.html',
  styleUrl: './alert-message.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertMessage {
  /** Tipo de aviso. Por defecto, informativo. */
  type = input<AlertType>('info');

  /** Título opcional que aparece encima del contenido. */
  title = input('');

  /** Determina si el usuario puede cerrar el aviso. */
  dismissible = input(false);

  /** Notifica al componente padre cuando el usuario cierra el aviso. */
  dismissed = output<void>();

  /** Controla la visibilidad sin depender del componente padre. */
  isVisible = signal(true);

  /**
   * Oculta el aviso y notifica el cierre.
   * El componente padre puede escuchar el evento para ejecutar acciones adicionales.
   */
  close(): void {
    this.isVisible.set(false);
    this.dismissed.emit();
  }
}
