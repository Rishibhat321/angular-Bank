import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { txns } from '../bank';

interface Transaction {
  date: string;
  description: string;
  type: any;
  amount: number;
  balance: string;
}

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './record-table.component.html',
  styleUrl: './record-table.component.css'
})


export class RecordTableComponent implements OnInit {

  originalTransactions: Transaction[] = [];
  transactions: Transaction[] = [];

  selectedDate: string = '';

  ngOnInit() {
    this.originalTransactions = txns;
    this.transactions = [...this.originalTransactions];
  }

  filterByDate() {
    if (!this.selectedDate) return;

    this.transactions = this.originalTransactions.filter(txn =>
      txn.date === this.selectedDate
    );
  }

  sortByAmount() {
    this.transactions = [...this.transactions].sort((a, b) => a.amount - b.amount);
  }
}