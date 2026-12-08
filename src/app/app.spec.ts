import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppModule } from './app-module';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('crea la aplicación', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it('muestra la portada y la entrada a disponibilidad en la ruta de inicio', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const pagina: HTMLElement = fixture.nativeElement;
    expect(pagina.querySelector('h1')?.textContent).toMatch(/Reserva\s*tu cancha/);
    expect(pagina.querySelector('main a[href="/disponibilidad"]')?.textContent).toContain('Consultar disponibilidad');
  });
});
