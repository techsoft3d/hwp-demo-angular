import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelTreeItemComponent } from './model-tree-item.component';
import { createFakeWebViewer } from '../testing/fake-web-viewer';

describe('ModelTreeItemComponent', () => {
  let component: ModelTreeItemComponent;
  let fixture: ComponentFixture<ModelTreeItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModelTreeItemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelTreeItemComponent);
    component = fixture.componentInstance;
    component.hwv = createFakeWebViewer();
    component.nodeId = 1;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });
});
