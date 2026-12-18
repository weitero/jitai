import { App, Editor, Modal, Notice, Plugin, Setting } from 'obsidian';
import { BUILTINS } from './pairs';
import { DEFAULT_SETTINGS, JitaiSettings, JitaiSettingTab } from './settings';
import { parseKanjiList, parsePairs } from './utils';

const convert = (text: string, map: Map<string, string>): string =>
	Array.from(text, (c) => map.get(c) ?? c).join('');

class ConfirmModal extends Modal {
	constructor(
		app: App,
		private readonly onConfirm: () => void,
	) {
		super(app);
	}

	onOpen(): void {
		this.setTitle('Convert the whole note?');
		this.contentEl.setText('No text is selected.');
		new Setting(this.contentEl)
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
	settings: JitaiSettings = { ...DEFAULT_SETTINGS };
	toKyu = new Map<string, string>();
	toShin = new Map<string, string>();

	async onload() {
		await this.loadSettings();
		this.overrideMaps();
		this.addSettingTab(new JitaiSettingTab(this.app, this));

		const DIRECTIONS = [
			{ id: 'to-kyujitai', title: 'Convert to 舊字體 (kyūjitai)', map: () => this.toKyu },
			{ id: 'to-shinjitai', title: 'Convert to 新字体 (shinjitai)', map: () => this.toShin },
		] as const;

		for (const { id, title, map } of DIRECTIONS) {
			this.addCommand({
				id,
				name: title,
				editorCallback: (editor) => this.convertEditor(editor, map()),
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
								editor.replaceSelection(convert(editor.getSelection(), map())),
							),
					);
				}
			}),
		);
	}

	async loadSettings() {
		const saved = (await this.loadData()) as JitaiSettings | null;
		this.settings = { ...DEFAULT_SETTINGS, ...saved };
	}

	overrideMaps() {
		const newToKyu = new Map(this.toKyu);
		const newToShin = new Map(this.toShin);

		const AMBIGUOUS = new Set(['弁']);
		BUILTINS.filter((p) => this.settings.enabledPairs.includes(p.id)).forEach((p) => {
			for (const [shin, kyu] of p.pairs) {
				if (!AMBIGUOUS.has(shin)) {
					newToKyu.set(shin, kyu);
				}
				newToShin.set(kyu, shin);
			}
		});

		for (const [shin, kyu] of parsePairs(this.settings.userPairs).pairs) {
			newToKyu.set(shin, kyu);
			newToShin.set(kyu, shin);
		}

		const ignoredKyu = parseKanjiList(this.settings.ignoredKyujitai);
		const ignoredShin = parseKanjiList(this.settings.ignoredShinjitai);
		for (const kyu of ignoredKyu) {
			newToShin.delete(kyu);
		}
		for (const shin of ignoredShin) {
			newToKyu.delete(shin);
		}

		this.toKyu = newToKyu;
		this.toShin = newToShin;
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
