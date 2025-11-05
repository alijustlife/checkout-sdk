import Foundation

@objc(CheckoutModuleHandler)
public class CheckoutModuleHandler: NSObject {
  
  @objc(sharedInstance)
  public static let shared = CheckoutModuleHandler()
  
  private override init() {}
  
  @objc public func initialize(args: [String: Any], completion: @escaping (Error?) -> Void) {
    
    guard let publicKey = args[ModuleConfigKeys.publicKey] as? String else {
      completion(CheckoutError.missingPublicKey.nsError)
      return
    }

    guard let environment = args[ModuleConfigKeys.environment] as? String else {
      completion(CheckoutError.missingEnvironment.nsError)
      return
    }
    
    guard let paymentSession = args[ModuleConfigKeys.paymentSession] as? [String: Any],
          let id = paymentSession[ModuleConfigKeys.paymentSessionId] as? String,
          let paymentSessionSecret = paymentSession[ModuleConfigKeys.paymentSessionSecret] as? String else {
      completion(CheckoutError.missingPaymentSession.nsError)
      return
    }
    
    CheckoutManager.shared.setEnvironment(value: environment)
    CheckoutManager.shared.setPublicKey(value: publicKey)
    CheckoutManager.shared.setPaymentSession(
      paymentSessionId: id,
      paymentSessionSecret: paymentSessionSecret
    )
    
    if let locale = args[ModuleConfigKeys.locale] as? String {
      CheckoutManager.shared.setLocale(locale: locale)
    }
    
    if let translations = args[ModuleConfigKeys.translations] as? [String: Any] {
      CheckoutManager.shared.setTranslations(translations: translations)
    }

    if let style = args[ModuleConfigKeys.style] as? [String: Any] {
      CheckoutManager.shared.setAppearance(style: style)
    }
        
    if let merchantIdentifier = args[ModuleConfigKeys.merchantIdentifier] as? String {
      CheckoutManager.shared.setMerchantIdentifier(value: merchantIdentifier)
    }
    
    CheckoutManager.shared.initializeSDK(completion: completion)
  }
  
  @objc public func clear() -> Bool {
    CheckoutManager.shared.clear()
    return true
  }
}
