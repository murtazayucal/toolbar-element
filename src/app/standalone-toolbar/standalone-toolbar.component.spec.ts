import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StandaloneToolbarComponent } from './standalone-toolbar.component';

describe('StandaloneToolbarComponent', () => {
  let component: StandaloneToolbarComponent;
  let fixture: ComponentFixture<StandaloneToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StandaloneToolbarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StandaloneToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
