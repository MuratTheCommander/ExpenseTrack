import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Expense } from '../model/expense';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-expense',
  imports: [NavbarComponent, FormsModule, RouterModule],
  templateUrl: './add-expense.component.html',
  styleUrl: './add-expense.component.scss',
  standalone: true
})
export class AddExpenseComponent implements OnInit {

  ngOnInit(): void {
    if (this.route.snapshot.paramMap.get('id')) {
      const id = this.route.snapshot.paramMap.get('id');
      if (id) {
        this.http.get<Expense>("http://localhost:8080/get-expense/" + id).subscribe({
          next: (res) => {
            this.expense = res;
          }
        })
      }
    }
  }

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  expense: Expense = {
    name: '',
    amount: 0,
    category: '',
    date: '',
    note: '',
  }

  onSubmit(f: any) {
    if (f.valid) {
      console.log("form is valid")
      if (!this.route.snapshot.paramMap.get('id')) {
        this.http.post("http://localhost:8080/add-expense", f.value)
          .subscribe({
            next: () => { this.router.navigate(["/expenses"]) },
            error: (err) => {
              console.error("Failed to save expense", err);
            }
          });
      } else {
        this.http.put("http://localhost:8080/update-expense/" + this.route.snapshot.paramMap.get('id'), f.value).subscribe({
          next: () => { this.router.navigate(["/expenses"]) },
          error: (err) => {
            console.error("Failed to update expense", err);
          }
        })
      }

    } else {
      console.log("Invalid form")
    }
  }




}
