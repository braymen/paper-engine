import { ipcRenderer, contextBridge } from 'electron'
import { DirectoryType } from './ipcs/open-folder'

contextBridge.exposeInMainWorld('electron', {
	save: (data: object, key: string, backup: boolean) => {
		return ipcRenderer.invoke('save', data, key, backup)
	},
	load: (key: string): object => {
		return ipcRenderer.invoke('load', key)
	},
	delete: (key: string) => {
		return ipcRenderer.invoke('delete', key)
	},
	openFolder: (directoryType: DirectoryType) => {
		return ipcRenderer.invoke('open-folder', directoryType)
	},
	achievement: (key: string) => {
		return ipcRenderer.invoke('achievement', key)
	},
	hasDlc: (appid: string) => {
		return ipcRenderer.invoke('has-dlc', appid)
	},
	link: (url: string) => {
		return ipcRenderer.invoke('link', url)
	},
	log: (level: string, message: string) => {
		return ipcRenderer.invoke('log', level, message)
	},
	setFullscreen: (fullscreen: boolean) => {
		return ipcRenderer.invoke('set-fullscreen', fullscreen)
	},
	getFullscreen: () => {
		return ipcRenderer.invoke('get-fullscreen')
	},
	notify: (message: string) => {
		return ipcRenderer.invoke('notify', message)
	},
	quit: () => {
		return ipcRenderer.invoke('quit')
	}
})
