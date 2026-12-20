import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';

import type { Order } from '../models/order';

/**
 * Generates downloadable PDF documents for marketplace orders.
 * The generated document is a purchase receipt for demonstration purposes,
 * not a legally valid tax invoice.
 */
@Injectable({
  providedIn: 'root',
})
export class OrderInvoiceService {
  private readonly currencyFormatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
  });

  /**
   * Creates a PDF receipt containing the order and delivery information.
   *
   * @param order Order whose information will be included in the document.
   * @returns Generated PDF document.
   */
  createInvoice(order: Order): jsPDF {
    const document = new jsPDF();
    const pageWidth = document.internal.pageSize.getWidth();
    const pageHeight = document.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;

    let currentY = 22;

    const addText = (value: string, x: number, y: number, maxWidth?: number): void => {
      const lines = maxWidth ? document.splitTextToSize(value, maxWidth) : value;

      document.text(lines, x, y);
    };

    const ensureSpace = (requiredHeight: number): void => {
      if (currentY + requiredHeight > pageHeight - 25) {
        document.addPage();
        currentY = 22;
      }
    };

    document.setFont('helvetica', 'bold');
    document.setFontSize(22);
    document.text('DOOMY', margin, currentY);

    document.setFontSize(10);
    document.setFont('helvetica', 'normal');
    document.text('Justificante de compra', margin, currentY + 8);

    document.setFont('helvetica', 'bold');
    document.text(`Pedido: ${order.id}`, pageWidth - margin, currentY, {
      align: 'right',
    });

    currentY += 22;

    document.setDrawColor(220, 220, 220);
    document.line(margin, currentY, pageWidth - margin, currentY);

    currentY += 12;

    document.setFont('helvetica', 'bold');
    document.setFontSize(12);
    document.text('Datos del pedido', margin, currentY);

    currentY += 8;

    document.setFont('helvetica', 'normal');
    document.setFontSize(10);

    document.text(
      `Fecha: ${new Date(order.createdAt).toLocaleDateString('es-ES')}`,
      margin,
      currentY,
    );

    currentY += 7;

    document.text(`Estado: ${this.getStatusLabel(order.status)}`, margin, currentY);

    currentY += 14;

    document.setFont('helvetica', 'bold');
    document.setFontSize(12);
    document.text('Dirección de entrega', margin, currentY);

    currentY += 8;

    document.setFont('helvetica', 'normal');
    document.setFontSize(10);

    const addressLines = [
      order.address.fullName,
      order.address.street,
      `${order.address.postalCode} ${order.address.city}`,
      order.address.province,
      `Teléfono: ${order.address.phone}`,
    ];

    for (const line of addressLines) {
      addText(line, margin, currentY, contentWidth);
      currentY += 6;
    }

    currentY += 8;

    document.setFont('helvetica', 'bold');
    document.setFontSize(12);
    document.text('Productos', margin, currentY);

    currentY += 9;

    document.setFontSize(9);
    document.setFillColor(245, 245, 245);
    document.rect(margin, currentY - 5, contentWidth, 10, 'F');

    document.text('Producto', margin + 2, currentY + 1);
    document.text('Cantidad', pageWidth - margin - 65, currentY + 1);
    document.text('Precio', pageWidth - margin - 2, currentY + 1, {
      align: 'right',
    });

    currentY += 12;

    document.setFont('helvetica', 'normal');

    for (const item of order.items) {
      ensureSpace(14);

      const productName = document.splitTextToSize(item.product.title, contentWidth - 90);

      const rowHeight = Math.max(7, productName.length * 5);

      document.text(productName, margin + 2, currentY);
      document.text(String(item.quantity), pageWidth - margin - 65, currentY);
      document.text(
        this.formatCurrency(item.product.price * item.quantity),
        pageWidth - margin - 2,
        currentY,
        { align: 'right' },
      );

      currentY += rowHeight + 4;
    }

    currentY += 8;
    ensureSpace(38);

    document.setDrawColor(220, 220, 220);
    document.line(margin, currentY, pageWidth - margin, currentY);

    currentY += 10;

    document.setFontSize(10);
    document.text('Subtotal', pageWidth - margin - 65, currentY);
    document.text(this.formatCurrency(order.subtotal), pageWidth - margin - 2, currentY, {
      align: 'right',
    });

    currentY += 7;

    document.text('Envío', pageWidth - margin - 65, currentY);
    document.text(this.formatCurrency(order.shipping), pageWidth - margin - 2, currentY, {
      align: 'right',
    });

    currentY += 9;

    document.setFont('helvetica', 'bold');
    document.setFontSize(12);
    document.text('Total', pageWidth - margin - 65, currentY);
    document.text(this.formatCurrency(order.total), pageWidth - margin - 2, currentY, {
      align: 'right',
    });

    const pageCount = document.getNumberOfPages();

    for (let page = 1; page <= pageCount; page += 1) {
      document.setPage(page);
      document.setFont('helvetica', 'normal');
      document.setFontSize(8);
      document.setTextColor(130, 130, 130);

      document.text('Documento demostrativo. No es una factura fiscal.', margin, pageHeight - 12);

      document.text(`Página ${page} de ${pageCount}`, pageWidth - margin, pageHeight - 12, {
        align: 'right',
      });
    }

    return document;
  }

  /**
   * Generates and downloads the PDF receipt for an order.
   *
   * @param order Order to download.
   */
  downloadInvoice(order: Order): void {
    const document = this.createInvoice(order);

    document.save(`factura-${order.id}.pdf`);
  }

  /** Formats a monetary amount using the marketplace currency. */
  private formatCurrency(value: number): string {
    return this.currencyFormatter.format(value);
  }

  /** Converts internal order statuses into readable Spanish labels. */
  private getStatusLabel(status: Order['status']): string {
    const labels: Record<Order['status'], string> = {
      processing: 'En preparación',
      shipped: 'Enviado',
      delivered: 'Entregado',
    };

    return labels[status];
  }
}
