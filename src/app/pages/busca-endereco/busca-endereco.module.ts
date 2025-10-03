import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BuscaEnderecoPageRoutingModule } from './busca-endereco-routing.module';

import { BuscaEnderecoPage } from './busca-endereco.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BuscaEnderecoPageRoutingModule
  ],
  declarations: [BuscaEnderecoPage]
})
export class BuscaEnderecoPageModule {}
