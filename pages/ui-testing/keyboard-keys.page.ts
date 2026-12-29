import type { Locator, Page } from '@playwright/test';
import { moduleHeading, openModule } from '../../utils/module';

/** /ui-testing/keyboard-keys/ — one text area that shows the pressed keys, key states, shortcuts and focus. */
export class KeyboardKeysPage {
  static readonly path = '/ui-testing/keyboard-keys/';
  readonly heading: Locator;
  readonly keyboardInput: Locator;
  readonly capsLockState: Locator;
  readonly key: Locator;
  readonly code: Locator;
  readonly lastShortcut: Locator;
  readonly focusedField: Locator;
  readonly resetButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = moduleHeading(page, 'Keyboard Keys');
    const playground = page.getByTestId('kk-playground');
    this.keyboardInput = playground.getByLabel('Keyboard Input');
    this.capsLockState = playground.getByTestId('kk-caps-lock');
    this.key = playground.getByTestId('kk-key');
    this.code = playground.getByTestId('kk-code');
    this.lastShortcut = playground.getByTestId('kk-shortcut');
    this.focusedField = playground.getByTestId('kk-focused');
    this.resetButton = playground.getByRole('button', { name: 'Reset', exact: true });
  }

  /** The state of a modifier key: "Pressed" or "Released". */
  modifierState(name: 'Ctrl' | 'Shift' | 'Alt' | 'Meta'): Locator {
    return this.page.getByTestId(`kk-mod-${name.toLowerCase()}`);
  }

  async holdKey(key: string): Promise<void> {
    await this.page.keyboard.down(key);
  }

  async releaseKey(key: string): Promise<void> {
    await this.page.keyboard.up(key);
  }

  /** Sends a key event with Caps Lock on or off: Playwright cannot turn on the real Caps Lock in Chromium. */
  async pressLetterWithCapsLock(capsLock: 'on' | 'off'): Promise<void> {
    const isOn = capsLock === 'on';
    await this.keyboardInput.dispatchEvent('keydown', { key: isOn ? 'A' : 'a', code: 'KeyA', modifierCapsLock: isOn });
  }

  async goto(): Promise<void> {
    await openModule(this.page, { path: KeyboardKeysPage.path, heading: this.heading, ready: this.keyboardInput });
  }
}
