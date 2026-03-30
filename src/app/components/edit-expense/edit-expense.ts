import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense';
import { ExpenseCategory } from '../../models/expense';

@Component({
  selector: 'app-edit-expense',
  imports: [FormsModule],
  templateUrl: './edit-expense.html',
  styleUrl: './edit-expense.css'
})
export class EditExpenseComponent implements OnInit {
  service = inject(ExpenseService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  id = '';
  title = signal('');
  amount = signal(0);
  category = signal<ExpenseCategory>('Food');

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
    const expense = this.service.getExpenseById(this.id);
    if (expense) {
      this.title.set(expense.title);
      this.amount.set(expense.amount);
      this.category.set(expense.category);
    }
  }

  onSubmit() {
    if (!this.title() || this.amount() <= 0) return;

    this.service.editExpense({
      id: this.id,
      title: this.title(),
      amount: this.amount(),
      category: this.category()
    });

    this.router.navigate(['/expenses']);
  }
}
