import { App, PluginSettingTab, SettingDefinitionItem } from 'obsidian';
import type JitaiPlugin from './main';
import { parsePairs } from './utils';

export interface JitaiSettings {
	userPairs: string;
}
export const DEFAULT_SETTINGS: JitaiSettings = { userPairs: '' };

export class JitaiSettingTab extends PluginSettingTab {
	plugin: JitaiPlugin;
	constructor(app: App, plugin: JitaiPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	override async setControlValue(key: string, value: unknown): Promise<void> {
		await super.setControlValue(key, value);
		if (key === 'userPairs') this.plugin.overrideMaps();
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: 'Custom pairs',
				desc: 'One pair per line: shinjirai first, then kyūjitai. Spaces are optional. These override builtin pairs.',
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
		];
	}
}
