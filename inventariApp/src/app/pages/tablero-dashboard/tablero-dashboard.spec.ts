import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableroDashboard } from './tablero-dashboard';

describe('TableroDashboard', () => {
  let component: TableroDashboard;
  let fixture: ComponentFixture<TableroDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableroDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableroDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
