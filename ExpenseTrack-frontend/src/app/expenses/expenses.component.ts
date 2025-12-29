import { Component, OnInit, ViewChild } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { RouterLink } from "@angular/router";
import { Expense } from '../model/expense';
import { HttpClient } from '@angular/common/http';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { AfterViewInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-expenses',
  imports: [NavbarComponent, RouterLink, CommonModule, MatTableModule, MatButtonModule, MatSort, MatSortModule,
    MatFormFieldModule, MatInputModule, FormsModule
  ],
  templateUrl: './expenses.component.html',
  styleUrl: './expenses.component.scss',
  standalone: true
})
export class ExpensesComponent implements OnInit, AfterViewInit {


  displayedColumns: string[] = ['name', 'amount', 'category', 'date', 'note', 'actions'];

  @ViewChild(MatSort) matSort !: MatSort;

  datasource: MatTableDataSource<Expense> = new MatTableDataSource<Expense>([]);

  categoryFilterValue: string = '';
  nameFilterValue: string = '';

  constructor(private http: HttpClient) {
    this.datasource.filterPredicate = (data: Expense, filter: string) => {

      const search = JSON.parse(filter);

      const matchesName = data.name.toLocaleLowerCase().includes(search.name);

      const matchesCategory = data.category.toLocaleLowerCase().includes(search.category);

      return matchesName && matchesCategory;

    }
  }

  ngOnInit(): void {
    this.showExpenses()
  }

  ngAfterViewInit(): void {
    this.datasource.sort = this.matSort;
  }

  applyFilters() {

    const filterValues = {
      name: this.nameFilterValue.trim().toLocaleLowerCase(),
      category: this.categoryFilterValue.trim().toLocaleLowerCase()
    }

    this.datasource.filter = JSON.stringify(filterValues);
  }

  showExpenses() {
    this.http.get<Expense[]>("http://localhost:8080/get-expenses").subscribe({
      next: (res) => {
        console.log("Expenses:", res)
        this.datasource.data = res;
      },
      error: (err) =>
        this.datasource.data = []
    })
  }

  deleteExpense(id: any) {
    this.http.delete("http://localhost:8080/delete-expense/" + id).subscribe({
      next: (res) => {
        console.log("expense with the id ", id, " deleted succesfully")
        this.showExpenses()
      }, error: (err) => {
        console.log("Erro while deleting the expense with the id ", id, " error is :", err)
      }
    })
  }
}
