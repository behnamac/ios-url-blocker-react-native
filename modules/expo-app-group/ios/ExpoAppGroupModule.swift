import ExpoModulesCore
import SafariServices

private let kAppGroupIdentifier = "group.com.urlblocker.shared"

public class ExpoAppGroupModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoAppGroup")

    Constant("appGroupIdentifier") {
      kAppGroupIdentifier
    }

    AsyncFunction("getContainerPath") { () throws -> String in
      guard let url = FileManager.default.containerURL(
        forSecurityApplicationGroupIdentifier: kAppGroupIdentifier
      ) else {
        throw NSError(
          domain: "ExpoAppGroup",
          code: 1,
          userInfo: [NSLocalizedDescriptionKey: "App Group container is unavailable. Check entitlements."]
        )
      }
      return url.path
    }

    AsyncFunction("reloadContentBlocker") { (identifier: String, promise: Promise) in
      DispatchQueue.main.async {
        SFContentBlockerManager.reloadContentBlocker(withIdentifier: identifier) { error in
          if let error = error {
            promise.reject("E_BLOCKER_RELOAD", error.localizedDescription)
          } else {
            promise.resolve(nil)
          }
        }
      }
    }
  }
}
