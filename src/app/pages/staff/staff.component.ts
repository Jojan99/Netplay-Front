import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompanyService } from '../../services/company.service';

interface StaffUser {
  id: number;
  names: string;
  lastname: string;
  email: string;
  username: string;
  profile_name: string;
}

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './staff.component.html',
})
export class StaffComponent implements OnInit {
  staff: StaffUser[] = [];
  isLoading   = false;
  showModal   = false;
  isSaving    = false;
  errorMsg    = '';
  successMsg  = '';

  form = {
    names:      '',
    lastname:   '',
    email:      '',
    username:   '',
    password:   '',
    profile_id: 3,
  };

  profiles = [
    { id: 2, label: 'Administrador' },
    { id: 3, label: 'Técnico' },
    { id: 4, label: 'Contador' },
  ];

  constructor(private companyService: CompanyService) {}

  ngOnInit(): void {
    this.loadStaff();
  }

  loadStaff(): void {
    this.isLoading = true;
    this.companyService.getStaff().subscribe({
      next: (res) => {
        this.isLoading = false;
        this.staff = res.data ?? [];
      },
      error: () => { this.isLoading = false; },
    });
  }

  openModal(): void {
    this.form      = { names: '', lastname: '', email: '', username: '', password: '', profile_id: 3 };
    this.errorMsg  = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  save(): void {
    this.isSaving = true;
    this.errorMsg = '';

    this.companyService.createStaff(this.form).subscribe({
      next: (res) => {
        this.isSaving = false;
        if (!res.error) {
          this.showModal  = false;
          this.successMsg = 'Usuario creado correctamente.';
          this.loadStaff();
          setTimeout(() => { this.successMsg = ''; }, 3000);
        } else {
          this.errorMsg = res.message || 'Error al crear el usuario.';
        }
      },
      error: (err) => {
        this.isSaving = false;
        this.errorMsg = err?.error?.message || 'Error al crear el usuario.';
      },
    });
  }

  profileLabel(pid: number): string {
    return this.profiles.find(p => p.id === pid)?.label ?? 'Desconocido';
  }

  roleBadge(name: string): string {
    const map: Record<string, string> = {
      'Administrador': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
      'Técnico':       'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
      'Contador':      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    };
    return map[name] ?? 'bg-gray-100 text-gray-700';
  }
}
