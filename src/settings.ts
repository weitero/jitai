import { App, PluginSettingTab, SettingDefinitionItem } from 'obsidian';
import type JitaiPlugin from './main';
import type { Id } from './pairs';
import { BUILTINS } from './pairs';
import { parsePairs } from './utils';

export interface JitaiSettings {
	userPairs: string;
	disabledShinjitai: string;
	disabledKyujitai: string;
	enabledPairs: Id[];
}
export const DEFAULT_SETTINGS: JitaiSettings = {
	userPairs: '',
	disabledShinjitai: '',
	disabledKyujitai: '',
	enabledPairs: ['joyo', 'jinmeiyo1', 'jinmeiyo2', 'hyogai'],
};

export class JitaiSettingTab extends PluginSettingTab {
	plugin: JitaiPlugin;
	constructor(app: App, plugin: JitaiPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	override async setControlValue(key: string, value: unknown): Promise<void> {
		await super.setControlValue(key, value);
		this.plugin.overrideMaps();
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const availablePairs = BUILTINS.filter(
			(p) => !this.plugin.settings.enabledPairs.includes(p.id),
		);
		return [
			{
				type: 'list',
				heading: 'Loaded Builtin Pairs',
				emptyState: 'No builtin pairs loaded yet.',
				items: this.plugin.settings.enabledPairs.map((id) => ({
					name: BUILTINS.find((p) => p.id === id)?.name ?? id,
					desc: BUILTINS.find((p) => p.id === id)?.desc ?? id,
					searchable: false,
				})),
				onDelete: (idx: number) => {
					this.plugin.settings.enabledPairs.splice(idx, 1);
					void this.plugin.saveData(this.plugin.settings);
					this.update();
				},
			},
			{
				type: 'list',
				heading: 'Available Builtin Pairs (click to load)',
				emptyState: 'All builtin pairs are loaded.',
				items: availablePairs.map((p) => ({
					name: p.name,
					desc: p.desc,
					searchable: false,
					action: () => {
						this.plugin.settings.enabledPairs.push(p.id);
						void this.plugin.saveData(this.plugin.settings);
						this.update();
					},
				})),
			},
			{
				type: 'group',
				heading: 'Advanced',
				items: [
					{
						name: 'Custom pairs',
						desc: 'One pair per line: shinjitai first, then kyūjitai. Spaces are optional. These override builtin pairs.',
						control: {
							type: 'textarea' as const,
							key: 'userPairs',
							placeholder: '彦彥',
							rows: 6,
							validate: (value: string) => {
								const { badLines } = parsePairs(value);
								return badLines.length
									? `Invalid lines: ${badLines.join(', ')}`
									: undefined;
							},
						},
					},
					{
						name: 'Ignored shinjitai kanji',
						desc: 'These kanji will be ignored during shinjitai-to-kyūjitai conversion.',
						control: {
							type: 'textarea' as const,
							key: 'disabledShinjitai',
							placeholder: '余富島野',
							rows: 2,
						},
					},
					{
						name: 'Ignored kyūjitai kanji',
						desc: 'These kanji will be ignored during kyūjitai-to-shinjitai conversion.',
						control: {
							type: 'textarea' as const,
							key: 'disabledKyujitai',
							placeholder: '嶋',
							rows: 2,
						},
					},
				],
			},
		];
	}
}
