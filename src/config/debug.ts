import Modes from '@config/modes';
import {readSandboxParams} from '@config/flags';

export const IS_BETA = import.meta.env.DEV;
// True only under the authorized local preview (the flag is injected by
// vite.preview.config.ts). Gates the preview-only un-blocking - see
// helpers/dom/previewRaf.ts and helpers/preventDeadlock.ts.
export const IS_PREVIEW = !!import.meta.env.VITE_PREVIEW;
const SANDBOX_PARAMS = (IS_BETA || IS_PREVIEW) && typeof(location) !== 'undefined' ? readSandboxParams(location.search) : undefined;
export const IS_POPUP_SANDBOX = !!SANDBOX_PARAMS?.popups;
export const IS_WIDGET_SANDBOX = !!SANDBOX_PARAMS?.widgets;
export const IS_SANDBOX_PAGE = IS_POPUP_SANDBOX || IS_WIDGET_SANDBOX;
export const DEBUG = (IS_BETA || Modes.debug);
const ctx: any = typeof(window) !== 'undefined' ? window : self;
export const MOUNT_CLASS_TO: any = DEBUG || true ? ctx : {};
export default DEBUG;
