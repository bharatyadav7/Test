import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  filtered: Employee[] = [];
  searchText = '';
  sortAsc = true;

  constructor(
    private empService: EmployeeService,
    private notif: NotificationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.empService.getAll().subscribe(list => {
      this.employees = list;
      this.applyFilters();
    });
  }

  applyFilters() {
    const s = this.searchText.trim().toLowerCase();
    let arr = this.employees.filter(e =>
      e.name.toLowerCase().includes(s) || e.department.toLowerCase().includes(s)
    );
    arr = arr.sort((a, b) => this.sortAsc ? a.salary - b.salary : b.salary - a.salary);
    this.filtered = arr;
  }

  toggleSort() {
    this.sortAsc = !this.sortAsc;
    this.applyFilters();
  }

  onDelete(id: number) {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    this.empService.delete(id);
    this.notif.show('Employee deleted', 'danger');
  }

  onEdit(id: number) {
    this.router.navigate(['/edit', id]);
  }
}
