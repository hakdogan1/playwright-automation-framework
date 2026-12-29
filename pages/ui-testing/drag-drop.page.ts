import type { Locator, Page } from '@playwright/test';
import { KanbanBoard } from '../components/kanban-board.component';
import { moduleHeading, openModule } from '../../utils/module';

/** /ui-testing/drag-drop/ — kanban board with native HTML5 drag and drop. */
export class DragDropPage {
  static readonly path = '/ui-testing/drag-drop/';
  readonly heading: Locator;
  readonly board: KanbanBoard;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Drag & Drop');
    this.board = new KanbanBoard(page.locator('body'));
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: DragDropPage.path, heading: this.heading, ready: this.board.card('QA review') });
    // The loading screen covers the cards for about two seconds, and a drag cannot start under it
    await this.page.getByRole('status', { name: 'Loading QA Practice' }).waitFor({ state: 'hidden' });
  }
}
