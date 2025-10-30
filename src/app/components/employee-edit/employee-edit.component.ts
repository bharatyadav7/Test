import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from '../../services/notification.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './employee-edit.component.html'
})
export class EmployeeEditComponent implements OnInit {
  form: FormGroup;
  empId!: number;
  employee?: Employee;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private empService: EmployeeService,
    private fb: FormBuilder,
    private notif: NotificationService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      department: ['', Validators.required],
      salary: [null, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id')!;
    this.empId = Number(idStr);
    this.employee = this.empService.getById(this.empId);
    if (!this.employee) {
      this.notif.show('Employee not found', 'danger');
      this.router.navigate(['/list']);
      return;
    }
    this.form.patchValue({
      name: this.employee.name,
      department: this.employee.department,
      salary: this.employee.salary
    });
  }

  get f() { return this.form.controls; }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, department, salary } = this.form.value;
    this.empService.update(this.empId, { name, department, salary: Number(salary) });
    this.notif.show('Employee updated', 'success');
    this.router.navigate(['/list']);
  }
}
