import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-new-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <main>
      <h2>Nueva serie</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div>
          <label for="title">Titulo</label>
          <input id="title" type="text" formControlName="title" />
          @if (form.controls.title.touched && form.controls.title.hasError('required')) {
            <small>El titulo es obligatorio.</small>
          }
          @if (form.controls.title.touched && form.controls.title.hasError('minlength')) {
            <small>Minimo 3 caracteres.</small>
          }
        </div>

        <div>
          <label for="channel">Canal</label>
          <input id="channel" type="text" formControlName="channel" />
          @if (form.controls.channel.touched && form.controls.channel.hasError('required')) {
            <small>El canal es obligatorio.</small>
          }
        </div>

        <div>
          <label for="rating">Rating</label>
          <input id="rating" type="number" formControlName="rating" />
          @if (form.controls.rating.touched && form.controls.rating.hasError('required')) {
            <small>El rating es obligatorio.</small>
          }
          @if (form.controls.rating.touched && (form.controls.rating.hasError('min') || form.controls.rating.hasError('max'))) {
            <small>El rating debe estar entre 0 y 10.</small>
          }
        </div>

        <button type="submit" [disabled]="form.invalid || submitting()">
          {{ submitting() ? 'Guardando...' : 'Crear serie' }}
        </button>
      </form>

      @if (serverMessage()) {
        <p>{{ serverMessage() }}</p>
      }
    </main>
  `
})
export class NewPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(SeriesService);
  private readonly router = inject(Router);

  readonly submitting = signal(false);
  readonly serverMessage = signal('');

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    channel: ['', [Validators.required]],
    rating: [null as number | null, [Validators.required, Validators.min(0), Validators.max(10)]]
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.serverMessage.set('');

    const raw = this.form.getRawValue();
    const payload = {
      title: raw.title ?? '',
      channel: raw.channel ?? '',
      rating: Number(raw.rating)
    };

    this.service.create(payload).subscribe({
      next: (res) => {
        const id = res?.id ?? res?._id ?? res?.data?.id ?? null;
        this.serverMessage.set(id ? `Serie creada con id: ${id}` : 'Serie creada (respuesta recibida).');
        setTimeout(() => {
          void this.router.navigate(['/home']);
        }, 1200);
      },
      error: () => this.serverMessage.set('Error al crear la serie.'),
      complete: () => this.submitting.set(false)
    });
  }
}
