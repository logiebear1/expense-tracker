import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Expense } from '../../models/expense';

@Component({
  selector: 'app-expense-item',
  imports: [CurrencyPipe],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css'
})
export class ExpenseItemComponent {
  @Input() expense!: Expense;
  @Output() deleteExpense = new EventEmitter<string>();

  router = inject(Router);

  onDelete() {
    this.deleteExpense.emit(this.expense.id);
  }

  onEdit() {
    this.router.navigate(['/edit', this.expense.id]);
  }

  get isHighExpense(): boolean {
    return this.expense.amount > 500;
  }

  getCategoryColor(): string {
    const colors: Record<string, string> = {
      Work: '#0d6efd',
      Personal: '#6f42c1',
      Grocery: '#20c997',
      Utilities: '#fd7e14',
      Shopping: '#e83e8c',
      Travel: '#0dcaf0',
      Food: '#ffc107'
    };
    return colors[this.expense.category] || '#6c757d';
  }
}
