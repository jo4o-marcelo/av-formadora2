import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BuscaEnderecoPage } from './busca-endereco.page';

const routes: Routes = [
  {
    path: '',
    component: BuscaEnderecoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BuscaEnderecoPageRoutingModule {}
