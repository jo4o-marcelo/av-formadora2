import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'apresentacao', pathMatch: 'full' },
  { 
    path: 'apresentacao', 
    loadChildren: () => import('./pages/apresentacao/apresentacao.module')
      .then(m => m.ApresentacaoPageModule) 
  },
  { 
    path: 'busca-endereco', 
    loadChildren: () => import('./pages/busca-endereco/busca-endereco.module')
      .then(m => m.BuscaEnderecoPageModule) 
  },
  { 
    path: 'perfil', 
    loadChildren: () => import('./pages/perfil/perfil.module')
      .then(m => m.PerfilPageModule) 
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
