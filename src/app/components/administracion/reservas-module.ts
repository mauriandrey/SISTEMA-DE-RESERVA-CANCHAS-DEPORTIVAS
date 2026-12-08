import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { FotoReferencia } from '../../shared/foto-referencia/foto-referencia';
import { EstadoReserva } from '../../shared/estado-reserva/estado-reserva';
import { TablaAdmin } from './tabla-admin/tabla-admin';
import { ConfirmarBorrado } from './confirmar-borrado/confirmar-borrado';
import { ListarReserva } from '../reserva/listar-reserva/listar-reserva';
import { CreateReserva } from '../reserva/create-reserva/create-reserva';
import { DetallesReserva } from '../reserva/detalles-reserva/detalles-reserva';
import { EditReserva } from '../reserva/edit-reserva/edit-reserva';
import { DeleteReserva } from '../reserva/delete-reserva/delete-reserva';
import { FormularioReserva } from '../reserva/formulario-reserva/formulario-reserva';
import { ListarReservaUtileria } from '../reserva-utileria/listar-reserva-utileria/listar-reserva-utileria';
import { CreateReservaUtileria } from '../reserva-utileria/create-reserva-utileria/create-reserva-utileria';
import { DetallesReservaUtileria } from '../reserva-utileria/detalles-reserva-utileria/detalles-reserva-utileria';
import { EditReservaUtileria } from '../reserva-utileria/edit-reserva-utileria/edit-reserva-utileria';
import { DeleteReservaUtileria } from '../reserva-utileria/delete-reserva-utileria/delete-reserva-utileria';
import { FormularioReservaUtileria } from '../reserva-utileria/formulario-reserva-utileria/formulario-reserva-utileria';

const rutas: Routes = [
  { path: '', pathMatch: 'full', component: ListarReserva, title: 'Reservas · Kancha' },
  { path: 'crear', component: CreateReserva, title: 'Crear reserva · Kancha' },
  { path: ':id', component: DetallesReserva, title: 'Detalle de reserva · Kancha' },
  { path: ':id/editar', component: EditReserva, title: 'Editar reserva · Kancha' },
  { path: ':id/eliminar', component: DeleteReserva, title: 'Eliminar reserva · Kancha' },
  { path: ':id/utileria', component: ListarReservaUtileria, title: 'Implementos de la reserva · Kancha' },
  { path: ':id/utileria/crear', component: CreateReservaUtileria, title: 'Crear implemento de reserva · Kancha' },
  { path: ':id/utileria/:utileriaId', component: DetallesReservaUtileria, title: 'Detalle de implemento de reserva · Kancha' },
  { path: ':id/utileria/:utileriaId/editar', component: EditReservaUtileria, title: 'Editar implemento de reserva · Kancha' },
  { path: ':id/utileria/:utileriaId/eliminar', component: DeleteReservaUtileria, title: 'Eliminar implemento de reserva · Kancha' },
];

@NgModule({
  declarations: [
    ListarReserva, CreateReserva, DetallesReserva, EditReserva, DeleteReserva, FormularioReserva,
    ListarReservaUtileria, CreateReservaUtileria, DetallesReservaUtileria, EditReservaUtileria, DeleteReservaUtileria, FormularioReservaUtileria,
  ],
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(rutas), FotoReferencia, EstadoReserva, TablaAdmin, ConfirmarBorrado],
})
export class ReservasModule {}
