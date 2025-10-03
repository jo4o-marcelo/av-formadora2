import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BuscaEnderecoPage } from './busca-endereco.page';

describe('BuscaEnderecoPage', () => {
  let component: BuscaEnderecoPage;
  let fixture: ComponentFixture<BuscaEnderecoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BuscaEnderecoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
