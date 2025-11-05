import Foundation
#if !TESTING
import CheckoutComponentsSDK
#endif

@objc(EventEmitter)
class EventEmitter: RCTEventEmitter {

  public static var shared: EventEmitter!
  private var continuation: CheckedContinuation<CheckoutComponents.PaymentSessionSubmissionResult, Error>?
  override init() {
    super.init()
    EventEmitter.shared = self
  }

  override func supportedEvents() -> [String]! {
    return Event.allCases.map { $0.rawValue }
  }

  public func sendEvent(type: Event, data: [String: Any]) {
    self.sendEvent(withName: type.rawValue, body: data)
  }

  @objc
  override static func requiresMainQueueSetup() -> Bool {
    return true
  }
   
    func awaitHandleSubmitResponse() async throws -> CheckoutComponents.PaymentSessionSubmissionResult {
      return try await withCheckedThrowingContinuation { continuation in
        self.continuation = continuation
      }
    }

    // 👇 These two functions will be called from React Native via NativeModules
    @objc func resolveHandleSubmit(_ data: NSDictionary) {
      let result = CheckoutComponents.PaymentSessionSubmissionResult(
        id: data["id"] as? String ?? "",
        status: data["status"] as? String ?? "",
        type: data["type"] as? String ?? "card"
      )
      continuation?.resume(returning: result)
      continuation = nil
    }

    @objc func rejectHandleSubmit(_ message: String) {
      continuation?.resume(throwing: NSError(domain: "handleSubmit", code: 1, userInfo: [NSLocalizedDescriptionKey: message]))
      continuation = nil
    }
}
