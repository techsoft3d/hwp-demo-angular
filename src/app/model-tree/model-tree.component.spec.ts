import { CommonModule } from '@angular/common';
import { ModelTreeItemComponent } from '../model-tree-item/model-tree-item.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelTreeComponent } from './model-tree.component';
import { createFakeWebViewer } from '../testing/fake-web-viewer';

describe('ModelTreeComponent', () => {
  let component: ModelTreeComponent;
  let fixture: ComponentFixture<ModelTreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ CommonModule ],
      declarations: [ ModelTreeComponent, ModelTreeItemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelTreeComponent);
    component = fixture.componentInstance;
    component.hwv = createFakeWebViewer();
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });
});
