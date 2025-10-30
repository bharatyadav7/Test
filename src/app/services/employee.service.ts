import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Employee } from '../models/employee.model';
import { EMPLOYEES } from '../data/employees';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employees$ = new BehaviorSubject<Employee[]>([...EMPLOYEES]);
  private nextId = Math.max(...EMPLOYEES.map(e => e.id)) + 1;

  getAll(): Observable<Employee[]> {
    return this.employees$.asObservable();
  }

  getById(id: number): Employee | undefined {
    return this.employees$.value.find(e => e.id === id);
  }

  add(employee: Omit<Employee, 'id'>) {
    const newEmployee: Employee = { id: this.nextId++, ...employee };
    this.employees$.next([...this.employees$.value, newEmployee]);
  }

  update(id: number, updated: Omit<Employee, 'id'>) {
    const list = this.employees$.value.map(e => e.id === id ? { id, ...updated } : e);
    this.employees$.next(list);
  }

  delete(id: number) {
    const list = this.employees$.value.filter(e => e.id !== id);
    this.employees$.next(list);
  }
}
