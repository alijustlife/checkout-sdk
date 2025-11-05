import SwiftUI

#if !TESTING
import CheckoutComponentsSDK
#endif

@objc(CheckoutManager)
public final class CheckoutManager: NSObject {
  
  internal typealias TranslationKeysDict = [CheckoutComponentsSDK.CheckoutComponents.TranslationKey : String]
  
  @objc(sharedInstance)
  public static let shared = CheckoutManager()
  
  // MARK: - Properties
  
  internal var checkoutComponents: CheckoutComponentsSDK.CheckoutComponents? = nil
  
  private var componentsByViewController: [UIViewController: CheckoutComponentsSDK.CheckoutComponents.Actionable] = [:]
  
  internal var paymentSession: PaymentSession?
  internal var publicKey: String?
  internal var environment: CheckoutComponents.Environment?
  internal var appearance: CheckoutComponents.DesignTokens?
  internal var locale: String? = nil
  internal var translations: [String : TranslationKeysDict]?
  internal var merchantIdentifier: String?
  
  private let appearanceManager = Appearance()
  private let translationsManager = Translations()
  
  private override init() {}
  
  // MARK: - Builders
  
  public func setPaymentSession(paymentSessionId: String, paymentSessionSecret: String) {
    if !paymentSessionId.isEmpty && !paymentSessionSecret.isEmpty {
      self.paymentSession = PaymentSession(
        id: paymentSessionId,
        paymentSessionSecret: paymentSessionSecret
      )
    } else {
      self.paymentSession = nil
    }
  }
  
  public func setPublicKey(value: String) {
    if !value.isEmpty {
      self.publicKey = value
    }
  }
  
  public func setEnvironment(value: String) {
    if value.lowercased() == "sandbox" {
      self.environment = .sandbox
    } else {
      self.environment = .production
    }
  }
  
  public func setAppearance(style: [String: Any]) {
    self.appearance = appearanceManager.processStyleConfiguration(from: style)
  }
  
  public func setLocale(locale: String) {
    if !locale.isEmpty {
      self.locale = locale
    }
  }
  
  public func setTranslations(translations: [String: Any]) {
    self.translations = translationsManager.extractTranslations(from: translations)
  }
  
  public func setMerchantIdentifier(value: String) {
    if !value.isEmpty {
      self.merchantIdentifier = value
    }
  }
  
  // MARK: - Module Functions
  
  public func initializeSDK(completion: @escaping (Error?) -> Void) {
    guard let publicKey = self.publicKey else {
      completion(CheckoutError.missingPublicKey.nsError)
      return
    }
    
    guard let environment = self.environment else {
      completion(CheckoutError.missingEnvironment.nsError)
      return
    }
    
    Task {
      do {
        let configuration = try await CheckoutComponents.Configuration(
          paymentSession: paymentSession,
          publicKey: publicKey,
          environment: environment,
          appearance: appearance ?? CheckoutComponents.DesignTokens(),
          locale: self.locale,
          translations: self.translations ?? [:],
          callbacks: createCallbacks()
        )
        
        checkoutComponents = CheckoutComponentsSDK.CheckoutComponents(configuration: configuration)
        completion(nil)
      } catch {
        completion(error)
      }
    }
  }
  
  public func clear() {
    checkoutComponents = nil
    componentsByViewController = [:]
    paymentSession = nil
    publicKey = nil
    environment = nil
    appearance = nil
    locale = nil
    translations = nil
    merchantIdentifier = nil
  }
  
  @objc public func submitComponent(viewController: UIViewController) {
    if let component = componentsByViewController[viewController] {
      DispatchQueue.main.async {
        component.submit()
      }
    }
  }
  
  @objc public func tokenizeComponent(viewController: UIViewController) {
    if let component = componentsByViewController[viewController] {
      DispatchQueue.main.async {
        component.tokenize()
      }
    }
  }
  
  @objc public func cleanupComponent(viewController: UIViewController) {
    componentsByViewController.removeValue(forKey: viewController)
  }
  
  // MARK: - Components
  
  private func extractCardConfig(from config: [String: Any]) -> (
    showPayButton: Bool,
    paymentButtonAction: CheckoutComponentsSDK.CheckoutComponents.PaymentButtonAction
  ) {
    let showPayButton = config[FlowConfigKeys.showPayButton] as? Bool ?? true
    let paymentButtonActionString = config[FlowConfigKeys.paymentButtonAction] as? String
    let paymentButtonAction: CheckoutComponentsSDK.CheckoutComponents.PaymentButtonAction =
    paymentButtonActionString == PaymentButtonAction.tokenize ? .tokenization : .payment
    return (showPayButton, paymentButtonAction)
  }
  
  @objc public func createComponent(
    type: CheckoutComponentType,
    config: [String: Any],
    onDimensionsChanged: @escaping (@convention(block) (CGSize) -> Void),
    completion: @escaping (UIViewController?, Error?) -> Void
  ) {
    switch type {
    case .card:
      createCard(config: config, onDimensionsChanged: onDimensionsChanged, completion: completion)
    case .flow:
      createFlow(config: config, onDimensionsChanged: onDimensionsChanged, completion: completion)
    case .applePay:
      createApplePay(config: config, onDimensionsChanged: onDimensionsChanged, completion: completion)
    }
  }
  
  @objc public func createCard(
    config: [String: Any],
    onDimensionsChanged: @escaping (@convention(block) (CGSize) -> Void),
    completion: @escaping (UIViewController?, Error?) -> Void
  ) {
    let (showPayButton, paymentButtonAction) = extractCardConfig(from: config)
    
    createAndRenderComponent(
      componentType: "Card",
      componentBuilder: { [weak self] in
        guard let self = self, let checkoutComponents = self.checkoutComponents else {
          throw CheckoutError.createFailed
        }
        return try await checkoutComponents.create(
          .card(
            showPayButton: showPayButton,
            paymentButtonAction: paymentButtonAction
          )
        )
      },
      onDimensionsChanged: onDimensionsChanged,
      completion: completion
    )
  }
  
  @objc public func createFlow(
    config: [String: Any],
    onDimensionsChanged: @escaping (@convention(block) (CGSize) -> Void),
    completion: @escaping (UIViewController?, Error?) -> Void
  ) {
    let (showPayButton, paymentButtonAction) = extractCardConfig(from: config)
    
    createAndRenderComponent(
      componentType: "Flow",
      componentBuilder: { [weak self] in
        guard let self = self, let checkoutComponents = self.checkoutComponents else {
          throw CheckoutError.createFailed
        }
        return try await checkoutComponents.create(
          .flow(options: [
            .card(
              showPayButton: showPayButton,
              paymentButtonAction: paymentButtonAction
            ),
            .applePay(merchantIdentifier: self.merchantIdentifier ?? "")
          ])
        )
      },
      onDimensionsChanged: onDimensionsChanged,
      completion: completion
    )
  }
  
  @objc public func createApplePay(
    config: [String: Any],
    onDimensionsChanged: @escaping (@convention(block) (CGSize) -> Void),
    completion: @escaping (UIViewController?, Error?) -> Void
  ) {
    createAndRenderComponent(
      componentType: "Apple Pay",
      componentBuilder: { [weak self] in
        guard let self = self, let checkoutComponents = self.checkoutComponents else {
          throw CheckoutError.createFailed
        }
        return try await checkoutComponents.create(
          .applePay(merchantIdentifier: self.merchantIdentifier ?? "")
        )
      },
      onDimensionsChanged: onDimensionsChanged,
      completion: completion
    )
  }
  
  private func createAndRenderComponent(
    componentType: String,
    componentBuilder: @escaping () async throws -> CheckoutComponents.Actionable,
    onDimensionsChanged: @escaping (@convention(block) (CGSize) -> Void),
    completion: @escaping (UIViewController?, Error?) -> Void
  ) {
    guard checkoutComponents != nil else {
      completion(nil, CheckoutError.createFailed)
      return
    }
    
    Task {
      do {
        let component = try await componentBuilder()
        
        await MainActor.run {
          if component.isAvailable {
            
            let view = MeasuringView {
              component.render()
            } onChange: { newSize in
              onDimensionsChanged(newSize)
            }
            let controller = UIHostingController(rootView: view)
            
            self.componentsByViewController[controller] = component
            
            completion(controller, nil)
          } else {
            completion(nil, nil)
            let message = "\(componentType) component unavailable"
            let errorData = ["message": message]
            EventEmitter.shared.sendEvent(type: .onError, data: errorData)
          }
        }
      } catch {
        // TODO "Implement complete error set"
        let errorCode = "Render error"
        let errorMessage = "\(componentType) component create error"
        EventEmitter.shared.sendEvent(type: .onError, data: [
          "errorCode": errorCode,
          "message": errorMessage
        ])
       
        completion(nil, error)
      }
    }
  }
  
  // MARK: - Helper Methods
  
  
  internal func createCallbacks() -> CheckoutComponents.Callbacks {
    return .init(
      onReady: { paymentMethod in
        EventEmitter.shared.sendEvent(type: .onReady, data: [
          "paymentMethod": paymentMethod.name
        ])
      },
      onChange: { paymentMethod in
        EventEmitter.shared.sendEvent(type: .onChange, data: [
          "paymentMethod": paymentMethod.name,
          "isValid": paymentMethod.isValid
        ])
      },
      onSubmit: { paymentMethod in
        EventEmitter.shared.sendEvent(type: .onSubmit, data: [
          "paymentMethod": paymentMethod.name,
        ])
      },
      onTokenized: { tokenizationResult in
        var eventData: [String: Any] = [
          "type": tokenizationResult.type.rawValue
        ]
        
        if let dataDict = try? JSONEncoder().encode(tokenizationResult.data),
           let dataDictionary = try? JSONSerialization.jsonObject(with: dataDict) as? [String: Any] {
          eventData["data"] = dataDictionary
        }
        
        if let cardMetadata = tokenizationResult.cardMetadata,
           let cardMetadataData = try? JSONEncoder().encode(cardMetadata),
           let cardMetadataDict = try? JSONSerialization.jsonObject(with: cardMetadataData) as? [String: Any] {
          eventData["cardMetadata"] = cardMetadataDict
        }
        
        if let preferredScheme = tokenizationResult.preferredScheme {
          eventData["preferredScheme"] = preferredScheme
        }
        
        EventEmitter.shared.sendEvent(
          type: .onTokenized,
          data: ["tokenizationResult": eventData]
        )
          return .accepted
      },
      handleSubmit: { sessionData async -> CheckoutComponents.APICallResult in
          // Step 1: Send event to RN
          EventEmitter.shared.sendEvent(type: .handleSubmit, data: [
              "sessionData": sessionData,
          ])

          // Step 2: Wait for result from RN
          do {
              let result = try await EventEmitter.shared.awaitHandleSubmitResponse()

              // Step 3: Return the result to Checkout SDK
              return .success(result)
          } catch {
              return .failure
          }
      },
      onSuccess: { paymentMethod, paymentID in
        EventEmitter.shared.sendEvent(type: .onSuccess, data: [
          "paymentMethod": paymentMethod.name,
          "paymentID": paymentID
        ])
      },
      onError: { error in
        #if TESTING
        // In testing environment, use mock error data
        let errorData = [
          "errorCode": "TEST_ERROR",
          "details": "Mock error details",
          "message": error.localizedDescription,
          "type": "TestError"
        ]
        #else
        // In production, access real SDK error properties
        let errorData = [
          "errorCode": error.errorCode,
          "details": error.details,
          "message": error.localizedDescription,
          "type": error.type
        ]
        #endif
        EventEmitter.shared.sendEvent(type: .onError, data: errorData)
      }
    )
  }
}
