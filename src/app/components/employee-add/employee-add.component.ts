import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html'
})
export class EmployeeAddComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private empService: EmployeeService,
    private notif: NotificationService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      department: ['', Validators.required],
      salary: [null, [Validators.required, Validators.min(0)]]
    });
  }

  get f() { return this.form.controls; }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, department, salary } = this.form.value;
    this.empService.add({ name, department, salary: Number(salary) });
    this.notif.show('Employee added successfully', 'success');
    this.router.navigate(['/list']);
  }
}
