import { Component } from '@angular/core';
import { EnderecoService } from 'src/app/services/endereco.service';


@Component({
  selector: 'app-busca-endereco',
  templateUrl: './busca-endereco.page.html',
  styleUrls: ['./busca-endereco.page.scss'],
  standalone: false
})
export class BuscaEnderecoPage {
  cep: string = '';
  resultado: any = null;
  loading = false;
  error = '';

  constructor(private enderecoService: EnderecoService) {}

  buscar() {
    if (!this.cep) {
      this.error = 'Digite um CEP válido';
      return;
    }

    // remove caracteres não numéricos
    const clean = this.cep.replace(/\D/g, '');

    this.loading = true;
    this.error = '';
    this.resultado = null;

    this.enderecoService.buscarPorCep(clean).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.erro) {
          this.error = 'CEP não encontrado.';
        } else {
          this.resultado = res;
        }
      },
      error: () => {
        this.loading = false;
        this.error = 'Erro ao consultar a API.';
      }
    });
  }
}
