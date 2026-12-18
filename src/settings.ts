import { App, PluginSettingTab, SettingDefinitionItem } from 'obsidian';
import type JitaiPlugin from './main';
import { parsePairs } from './utils';

export interface JitaiSettings {
	userPairs: string;
	disabledShinjitai: string;
	disabledKyujitai: string;
}
export const DEFAULT_SETTINGS: JitaiSettings = {
	userPairs: '',
	disabledShinjitai: '',
	disabledKyujitai: '',
};

export class JitaiSettingTab extends PluginSettingTab {
	plugin: JitaiPlugin;
	constructor(app: App, plugin: JitaiPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	override async setControlValue(key: string, value: unknown): Promise<void> {
		await super.setControlValue(key, value);
		if (key === 'userPairs' || key === 'disabledShinjitai' || key === 'disabledKyujitai')
			this.plugin.overrideMaps();
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				type: 'group',
				heading: 'Advanced customization',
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
						name: 'Ignore shinjitai kanji',
						desc: 'These kanji will be ignore during shinjitai-to-kyūjitai conversion.',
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
