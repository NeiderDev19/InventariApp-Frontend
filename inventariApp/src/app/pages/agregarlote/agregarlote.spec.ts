import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Agregarlote } from './agregarlote';

describe('Agregarlote', () => {
  let component: Agregarlote;
  let fixture: ComponentFixture<Agregarlote>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Agregarlote]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Agregarlote);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
