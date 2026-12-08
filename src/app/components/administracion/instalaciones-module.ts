import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { FotoReferencia } from '../../shared/foto-referencia/foto-referencia';
import { TablaAdmin } from './tabla-admin/tabla-admin';
import { ConfirmarBorrado } from './confirmar-borrado/confirmar-borrado';
import { ListarCancha } from '../cancha/listar-cancha/listar-cancha';
import { CreateCancha } from '../cancha/create-cancha/create-cancha';
import { DetallesCancha } from '../cancha/detalles-cancha/detalles-cancha';
import { EditCancha } from '../cancha/edit-cancha/edit-cancha';
import { DeleteCancha } from '../cancha/delete-cancha/delete-cancha';
import { FormularioCancha } from '../cancha/formulario-cancha/formulario-cancha';
import { ListarHorarioAtencion } from '../horario-atencion/listar-horario-atencion/listar-horario-atencion';
import { CreateHorarioAtencion } from '../horario-atencion/create-horario-atencion/create-horario-atencion';
import { DetallesHorarioAtencion } from '../horario-atencion/detalles-horario-atencion/detalles-horario-atencion';
import { EditHorarioAtencion } from '../horario-atencion/edit-horario-atencion/edit-horario-atencion';
import { DeleteHorarioAtencion } from '../horario-atencion/delete-horario-atencion/delete-horario-atencion';
import { FormularioHorarioAtencion } from '../horario-atencion/formulario-horario-atencion/formulario-horario-atencion';
import { ListarUtileria } from '../utileria/listar-utileria/listar-utileria';
import { CreateUtileria } from '../utileria/create-utileria/create-utileria';
import { DetallesUtileria } from '../utileria/detalles-utileria/detalles-utileria';
import { EditUtileria } from '../utileria/edit-utileria/edit-utileria';
import { DeleteUtileria } from '../utileria/delete-utileria/delete-utileria';
import { FormularioUtileria } from '../utileria/formulario-utileria/formulario-utileria';

const rutas: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'reservas' },
  { path: 'canchas', component: ListarCancha, title: 'Canchas · Kancha' },
  { path: 'canchas/crear', component: CreateCancha, title: 'Crear cancha · Kancha' },
  { path: 'canchas/:id', component: DetallesCancha, title: 'Detalle de cancha · Kancha' },
  { path: 'canchas/:id/editar', component: EditCancha, title: 'Editar cancha · Kancha' },
  { path: 'canchas/:id/eliminar', component: DeleteCancha, title: 'Eliminar cancha · Kancha' },
  { path: 'horarios', component: ListarHorarioAtencion, title: 'Horarios de atención · Kancha' },
  { path: 'horarios/crear', component: CreateHorarioAtencion, title: 'Crear horario · Kancha' },
  { path: 'horarios/:dia', component: DetallesHorarioAtencion, title: 'Detalle de horario · Kancha' },
  { path: 'horarios/:dia/editar', component: EditHorarioAtencion, title: 'Editar horario · Kancha' },
  { path: 'horarios/:dia/eliminar', component: DeleteHorarioAtencion, title: 'Eliminar horario · Kancha' },
  { path: 'utileria', component: ListarUtileria, title: 'Utilería · Kancha' },
  { path: 'utileria/crear', component: CreateUtileria, title: 'Crear implemento · Kancha' },
  { path: 'utileria/:id', component: DetallesUtileria, title: 'Detalle de implemento · Kancha' },
  { path: 'utileria/:id/editar', component: EditUtileria, title: 'Editar implemento · Kancha' },
  { path: 'utileria/:id/eliminar', component: DeleteUtileria, title: 'Eliminar implemento · Kancha' },
  { path: 'reservas', loadChildren: () => import('./reservas-module').then(m => m.ReservasModule) },
  { path: '', loadChildren: () => import('./personas-module').then(m => m.PersonasModule) },
];

@NgModule({
  declarations: [
    ListarCancha, CreateCancha, DetallesCancha,
    EditCancha, DeleteCancha, FormularioCancha,
    ListarHorarioAtencion, CreateHorarioAtencion, DetallesHorarioAtencion,
    EditHorarioAtencion, DeleteHorarioAtencion, FormularioHorarioAtencion,
    ListarUtileria, CreateUtileria, DetallesUtileria,
    EditUtileria, DeleteUtileria, FormularioUtileria,
  ],
  imports: [CommonModule, ReactiveFormsModule, FotoReferencia, TablaAdmin, ConfirmarBorrado, RouterModule.forChild(rutas)],
})
export class InstalacionesModule {}
