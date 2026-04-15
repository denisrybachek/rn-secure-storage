import { TurboModule, TurboModuleRegistry } from 'react-native';

export const ACCESSIBLE = {
    WHEN_UNLOCKED: 'AccessibleWhenUnlocked',
    AFTER_FIRST_UNLOCK: 'AccessibleAfterFirstUnlock',
    ALWAYS: 'AccessibleAlways',
    WHEN_PASSCODE_SET_THIS_DEVICE_ONLY: 'AccessibleWhenPasscodeSetThisDeviceOnly',
    WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'AccessibleWhenUnlockedThisDeviceOnly',
    AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY: 'AccessibleAfterFirstUnlockThisDeviceOnly',
    ALWAYS_THIS_DEVICE_ONLY: 'AccessibleAlwaysThisDeviceOnly',
};


export interface Spec extends TurboModule {
  set(key: string, value: string, options?: Object): Promise<string>;
  get(key: string): Promise<string>;
  remove(key: string): Promise<string>;
  exists(key: string): Promise<boolean>;

}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeSecureStorage');