import SafariServices
import os.log

private let kAppGroupIdentifier = "group.com.urlblocker.shared"
private let kRulesFileName = "block_rules.json"

class SafariWebExtensionHandler: NSObject, NSExtensionRequestHandling {

    func beginRequest(with context: NSExtensionContext) {
        let item = context.inputItems.first as? NSExtensionItem
        let message = item?.userInfo?[SFExtensionMessageKey]

        var payload: [String: Any] = [:]
        if let msg = message as? [String: Any], msg["command"] as? String == "getRules" {
            payload["rulesJson"] = readRulesFile() ?? "[]"
        } else {
            payload["echo"] = message as Any
        }

        let response = NSExtensionItem()
        response.userInfo = [SFExtensionMessageKey: payload]
        context.completeRequest(returningItems: [response], completionHandler: nil)
    }

    private func readRulesFile() -> String? {
        guard let container = FileManager.default.containerURL(
            forSecurityApplicationGroupIdentifier: kAppGroupIdentifier
        ) else {
            return nil
        }
        let url = container.appendingPathComponent(kRulesFileName)
        return try? String(contentsOf: url, encoding: .utf8)
    }
}
