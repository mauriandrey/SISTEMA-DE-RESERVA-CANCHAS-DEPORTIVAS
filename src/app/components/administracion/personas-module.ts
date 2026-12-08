import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { CampoAcceso } from '../auth/campo-acceso/campo-acceso';
import { TablaAdmin } from './tabla-admin/tabla-admin';
import { ConfirmarBorrado } from './confirmar-borrado/confirmar-borrado';
import { ListarCliente } from '../cliente/listar-cliente/listar-cliente';
import { DetallesCliente } from '../cliente/detalles-cliente/detalles-cliente';
import { CreateCliente } from '../cliente/create-cliente/create-cliente';
import { EditCliente } from '../cliente/edit-cliente/edit-cliente';
import { DeleteCliente } from '../cliente/delete-cliente/delete-cliente';
import { FormularioCliente } from '../cliente/formulario-cliente/formulario-cliente';
import { CamposCliente } from '../cliente/campos-cliente/campos-cliente';
import { ListarUsuario } from '../usuario/listar-usuario/listar-usuario';
import { DetallesUsuario } from '../usuario/detalles-usuario/detalles-usuario';
import { CreateUsuario } from '../usuario/create-usuario/create-usuario';
import { EditUsuario } from '../usuario/edit-usuario/edit-usuario';
import { DeleteUsuario } from '../usuario/delete-usuario/delete-usuario';

const rutas: Routes = [
  { path: 'clientes', component: ListarCliente, title: 'Listado de clientes · Kancha' },
  { path: 'clientes/crear', component: CreateCliente, title: 'Crear cliente · Kancha' },
  { path: 'clientes/:id', component: DetallesCliente, title: 'Detalle de cliente · Kancha' },
  { path: 'clientes/:id/editar', component: EditCliente, title: 'Editar cliente · Kancha' },
  { path: 'clientes/:id/eliminar', component: DeleteCliente, title: 'Eliminar cliente · Kancha' },
  { path: 'usuarios', component: ListarUsuario, title: 'Listado de usuarios · Kancha' },
  { path: 'usuarios/crear', component: CreateUsuario, title: 'Crear usuario · Kancha' },
  { path: 'usuarios/:id', component: DetallesUsuario, title: 'Detalle de usuario · Kancha' },
  { path: 'usuarios/:id/editar', component: EditUsuario, title: 'Editar usuario · Kancha' },
  { path: 'usuarios/:id/eliminar', component: DeleteUsuario, title: 'Eliminar usuario · Kancha' },
];

@NgModule({
  declarations: [
    ListarCliente, DetallesCliente, CreateCliente, EditCliente, DeleteCliente, FormularioCliente, CamposCliente,
    ListarUsuario, DetallesUsuario, CreateUsuario, EditUsuario, DeleteUsuario,
  ],
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(rutas), CampoAcceso, TablaAdmin, ConfirmarBorrado],
})
export class PersonasModule {}
