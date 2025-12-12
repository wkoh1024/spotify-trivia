import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TriviaGame } from './trivia-game';

describe('TriviaGame', () => {
  let component: TriviaGame;
  let fixture: ComponentFixture<TriviaGame>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TriviaGame]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TriviaGame);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
