import UIKit
import MobileCoreServices

private let kAppGroupIdentifier = "group.com.urlblocker.shared"
private let kSharedBlockerFileName = "blockerList.json"

class ContentBlockerRequestHandler: NSObject, NSExtensionRequestHandling {

    func beginRequest(with context: NSExtensionContext) {
        guard let attachment = makeAttachment() else {
            context.completeRequest(returningItems: [], completionHandler: nil)
            return
        }

        let item = NSExtensionItem()
        item.attachments = [attachment]
        context.completeRequest(returningItems: [item], completionHandler: nil)
    }

    private func makeAttachment() -> NSItemProvider? {
        if let container = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: kAppGroupIdentifier) {
            let sharedURL = container.appendingPathComponent(kSharedBlockerFileName)
            if FileManager.default.fileExists(atPath: sharedURL.path) {
                return NSItemProvider(contentsOf: sharedURL)
            }
        }

        if let bundleURL = Bundle.main.url(forResource: "blockerList", withExtension: "json") {
            return NSItemProvider(contentsOf: bundleURL)
        }

        return nil
    }
}
