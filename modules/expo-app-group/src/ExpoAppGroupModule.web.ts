export default {
  appGroupIdentifier: "group.com.urlblocker.shared",
  async getContainerPath(): Promise<string> {
    return "";
  },
  async reloadContentBlocker(_identifier: string): Promise<void> {},
};
