export type ElectronIPC = {
	save: (data: object, key: string, backup: boolean) => void
	load: (key: string) => Promise<object>
	delete: (key: string) => void
	openFolder: (directoryType: 'Root' | 'Saves' | 'Logs' | 'Backups') => void
	achievement: (key: string) => void
	hasDlc: (appid: string) => boolean
	link: (url: string) => void
	log: (level: string, message: string) => void
	setFullscreen: (fullscreen: boolean) => void
	getFullscreen: () => boolean
	notify: (message: string) => void
	quit: () => void
}
