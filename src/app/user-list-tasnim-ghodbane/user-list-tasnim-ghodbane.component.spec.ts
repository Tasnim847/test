import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListTasnimGhodbaneComponent } from './user-list-tasnim-ghodbane.component';

describe('UserListMedaliAbidiComponent', () => {
  let component: UserListTasnimGhodbaneComponent;
  let fixture: ComponentFixture<UserListTasnimGhodbaneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListTasnimGhodbaneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListTasnimGhodbaneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
