import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalMedidaComponent } from './modal-medida.component';

describe('ModalMedidaComponent', () => {
  let component: ModalMedidaComponent;
  let fixture: ComponentFixture<ModalMedidaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalMedidaComponent]
    });
    fixture = TestBed.createComponent(ModalMedidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
