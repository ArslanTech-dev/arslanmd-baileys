import { platform, release } from 'os'
import { proto } from 'protococktail'
import type { BrowsersMap } from '../Types'

const PLATFORM_MAP = {
	aix: 'AIX',
	darwin: 'Mac OS',
	win32: 'Windows',
	android: 'Android',
	freebsd: 'FreeBSD',
	openbsd: 'OpenBSD',
	sunos: 'Solaris',
	linux: undefined,
	haiku: undefined,
	cygwin: undefined,
	netbsd: undefined
}

/** Ready-made values for the `browser` option: how your bot appears in the phone's list of linked devices. */
export const Browsers: BrowsersMap = {
	ubuntu: browser => ['Ubuntu', browser, '22.04.4'],
	macOS: browser => ['Mac OS', browser, '14.4.1'],
	baileys: browser => ['Baileys', browser, '6.5.0'],
	windows: browser => ['Windows', browser, '10.0.22631'],
	// NOTE: `['<name>', 'Android', '']` (name first, 'Android' second) is intentional, not a bug -
	// it's the opposite shape from ubuntu/macOS/windows above because those describe a *browser on
	// an OS* ([os, browser, version]), while this describes a *native Android companion*, which WA
	// identifies by its second element. validate-connection.ts keys off `browser[1]` to decide the
	// UserAgent platform (ANDROID vs WEB) and the DeviceProps platform type, and
	// companion-reg-client-utils.ts keys off it for the pairing-code platform - flipping the order
	// would silently stop both from recognizing the device as Android.
	android: browser => [browser, 'Android', ''],
	/** Ready-made Android companion entry. Defaults to 'Android Phone' as the device name; pass your own (e.g. `Browsers.androidPhone('Chrome')`) to show a different name in WhatsApp's linked-devices list. */
	androidPhone: (browser = 'Android Phone') => [browser, 'Android', ''],
	/** The appropriate browser based on your OS & release */
	appropriate: browser => [PLATFORM_MAP[platform()] || 'Ubuntu', browser, release()]
}

/**
 * Gives WhatsApp's number for a browser.
 *
 * @param browser - its name, such as `'Chrome'`
 * @returns the number as text. An unknown name gives Chrome's
 */
export const getPlatformId = (browser: string) => {
	const platformType = proto.DeviceProps.PlatformType[browser.toUpperCase() as any]
	return platformType ? platformType.toString() : '1' //chrome
}
