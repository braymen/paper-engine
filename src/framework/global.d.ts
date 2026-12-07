import type { ElectronIPC } from './types/ElectronIPC'

declare global {
	interface Window {
		electron: ElectronIPC
	}
}
