import { App, PluginSettingTab, SettingDefinitionItem } from 'obsidian';
import type JitaiPlugin from './main';
import { parsePairs } from './utils';

export interface JitaiSettings {
	userPairs: string;
	ignoredShinjitai: string;
	ignoredKyujitai: string;
	enableJoyo: boolean;
	enableJinmeiyo1: boolean;
	enableJinmeiyo2: boolean;
	enableHyogai: boolean;
	enableKadokawa: boolean;
	enableToyo: boolean;
	enableJis: boolean;
}
export const DEFAULT_SETTINGS: JitaiSettings = {
	userPairs: '',
	ignoredShinjitai: '',
	ignoredKyujitai: '',
	enableJoyo: true,
	enableJinmeiyo1: true,
	enableJinmeiyo2: true,
	enableHyogai: true,
	enableKadokawa: true,
	enableToyo: false,
	enableJis: false,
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
				heading: 'Builtin pairs',
				items: [
					{
						name: 'Jōyō kanji (常用漢字)',
						desc: 'Load pairs from regular-use kanji.',
						control: { type: 'toggle', key: 'enableJoyo' },
					},
					{
						name: 'Jinmeiyō kanji (人名用漢字「一」)',
						desc: 'Load pairs from kanji for use in personal names (1).',
						control: { type: 'toggle', key: 'enableJinmeiyo1' },
					},
					{
						name: 'Jinmeiyō kanji (人名用漢字「二」)',
						desc: 'Load pairs from kanji for use in personal names (2).',
						control: { type: 'toggle', key: 'enableJinmeiyo2' },
					},
					{
						name: 'Hyōgai kanji (表外漢字)',
						desc: 'Load pairs from kanji from outside the table.',
						control: { type: 'toggle', key: 'enableHyogai' },
					},
					{
						name: 'Kadokawa Shin Jigen (角川新字源)',
						desc: '',
						control: { type: 'toggle', key: 'enableKadokawa' },
					},
					{
						name: 'Tōyō kanji (当用漢字)',
						desc: 'Load pairs from general-use kanji.',
						control: { type: 'toggle', key: 'enableToyo' },
					},
					{
						name: 'Extended shinjitai (拡張新字体)',
						desc: 'Load pairs from extended new character form.',
						control: { type: 'toggle', key: 'enableJis' },
					},
				],
			},
			{
				type: 'group',
				heading: 'Advanced Settings',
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
							key: 'ignoredShinjitai',
							placeholder: '余富島野',
							rows: 2,
						},
					},
					{
						name: 'Ignored kyūjitai kanji',
						desc: 'These kanji will be ignored during kyūjitai-to-shinjitai conversion.',
						control: {
							type: 'textarea' as const,
							key: 'ignoredKyujitai',
							placeholder: '嶋',
							rows: 2,
						},
					},
				],
			},
		];
	}
}
