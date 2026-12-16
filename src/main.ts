import { App, Editor, Modal, Notice, Plugin, Setting } from 'obsidian';
import { toKyu, toShin } from './pairs';

const DIRECTIONS = [
	{ id: 'to-kyujitai', title: 'Convert to 舊字體 (kyūjitai)', map: toKyu },
	{ id: 'to-shinjitai', title: 'Convert to 新字体 (shinjitai)', map: toShin },
] as const;

const convert = (text: string, map: Map<string, string>): string =>
	Array.from(text, (c) => map.get(c) ?? c).join('');

class ConfirmModal extends Modal {
	constructor(
		app: App,
		private onConfirm: () => void,
	) {
		super(app);
	}

	onOpen(): void {
		this.setTitle('Convert the whole note?');
		this.containerEl.setText('No text is selected.');
		new Setting(this.modalEl)
			.addButton((button) => button.setButtonText('Cancel').onClick(() => this.close()))
			.addButton((button) =>
				button
					.setButtonText('Convert')
					.setCta()
					.onClick(() => {
						this.close();
						this.onConfirm();
					}),
			);
	}
}

export default class JitaiPlugin extends Plugin {
	onload(): void {
		for (const { id, title, map } of DIRECTIONS) {
			this.addCommand({
				id,
				name: title,
				editorCallback: (editor) => this.convertEditor(editor, map),
			});
		}

		this.registerEvent(
			this.app.workspace.on('editor-menu', (menu, editor) => {
				if (!editor.somethingSelected()) return;
				for (const { title, map } of DIRECTIONS) {
					menu.addItem((item) =>
						item
							.setTitle(title)
							.setIcon('languages')
							.onClick(() =>
								editor.replaceSelection(convert(editor.getSelection(), map)),
							),
					);
				}
			}),
		);
	}

	private convertEditor(editor: Editor, map: Map<string, string>): void {
		if (editor.somethingSelected()) {
			editor.replaceSelection(convert(editor.getSelection(), map));
			return;
		}

		const text = editor.getValue();
		const result = convert(text, map);
		if (result === text) {
			new Notice('Nothing to convert.');
			return;
		}

		new ConfirmModal(this.app, () => {
			const cursor = editor.getCursor();
			editor.setValue(result);
			editor.setCursor(cursor);
		}).open();
	}
}
