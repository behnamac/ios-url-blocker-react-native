package expo.modules.appgroup

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoAppGroupModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExpoAppGroup")

    Constant("appGroupIdentifier") {
      "group.com.urlblocker.shared"
    }

    AsyncFunction("getContainerPath") {
      throw Exception("App Group is only available on iOS")
    }

    AsyncFunction("reloadContentBlocker") { _identifier: String ->
      throw Exception("Content Blocker reload is only available on iOS")
    }
  }
}
