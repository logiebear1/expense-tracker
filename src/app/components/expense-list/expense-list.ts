import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense';
import { ExpenseItemComponent } from '../expense-item/expense-item';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseItemComponent, RouterLink],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css'
})
export class ExpenseListComponent {
  service = inject(ExpenseService);

  onDelete(id: string) {
    this.service.deleteExpense(id);
  }
}
