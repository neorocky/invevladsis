import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedidaMarcaComponent } from './medida-marca.component';

describe('MedidaMarcaComponent', () => {
  let component: MedidaMarcaComponent;
  let fixture: ComponentFixture<MedidaMarcaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MedidaMarcaComponent]
    });
    fixture = TestBed.createComponent(MedidaMarcaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
