import Foundation

// MARK: - Component Type Enumeration

@objc public enum CheckoutComponentType: Int, CaseIterable {
    case card = 0
    case flow = 1
    case applePay = 2
}
