import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseService } from '../../services/expense';
import { ExpenseCategory } from '../../models/expense';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpenseComponent {
  service = inject(ExpenseService);
  router = inject(Router);

  title = signal('');
  amount = signal(0);
  category = signal<ExpenseCategory>('Food');

  onSubmit() {
    if (!this.title() || this.amount() <= 0) return;

    this.service.addExpense({
      id: crypto.randomUUID(),
      title: this.title(),
      amount: this.amount(),
      category: this.category()
    });

    this.router.navigate(['/expenses']);
  }
}
