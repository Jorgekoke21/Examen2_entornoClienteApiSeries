import { Component, inject, OnInit, signal } from '@angular/core';
import { Serie, SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  template: `
    <main>
      <h2>Listado de series</h2>

      @if (loading()) {
        <p>Cargando series...</p>
      }

      @if (errorMessage()) {
        <p>{{ errorMessage() }}</p>
      }

      @if (!loading() && !errorMessage()) {
        <section>
          @for (item of series(); track item.id ?? item.title) {
            <article>
              <h3>{{ item.title }}</h3>
              <p>Canal: {{ item.channel }}</p>
              <p>Rating: {{ item.rating }}</p>
            </article>
          } @empty {
            <p>No hay series para mostrar.</p>
          }
        </section>
      }
    </main>
  `
})
export class HomePageComponent implements OnInit {
  private readonly service = inject(SeriesService);

  readonly loading = signal(true);
  readonly errorMessage = signal('');
  readonly series = signal<Serie[]>([]);

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: (data) => this.series.set(data),
      error: () => {
        this.errorMessage.set('No se pudieron cargar series.');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false)
    });
  }
}
