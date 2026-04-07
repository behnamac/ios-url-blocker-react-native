import { NativeModule, requireNativeModule } from "expo";

declare class ExpoAppGroupNative extends NativeModule {
  appGroupIdentifier: string;
  getContainerPath(): Promise<string>;
  reloadContentBlocker(identifier: string): Promise<void>;
}

export default requireNativeModule<ExpoAppGroupNative>("ExpoAppGroup");
