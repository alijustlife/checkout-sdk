import SwiftUI

#if !TESTING
import CheckoutComponentsSDK
#endif

@objc(Appearance)
public class Appearance: NSObject {
  
  // MARK: - Public Methods
  
  public func buildDesignTokens(from styleDict: [String: Any]) -> CheckoutComponents.DesignTokens {
    let colorTokens = extractColorTokens(from: styleDict["colorTokensMain"] as? [String: Any])
    
    let fonts = extractFonts(from: styleDict["fonts"] as? [String: Any])
    
    let borderButtonRadius = extractBorderRadius(from: styleDict["borderButtonRadius"])
    let borderFormRadius = extractBorderRadius(from: styleDict["borderFormRadius"])
    
    let tokens = CheckoutComponents.DesignTokens(
      colorTokensMain: colorTokens,
      fonts: fonts,
      borderButtonRadius: borderButtonRadius,
      borderFormRadius: borderFormRadius
    )
    
    return tokens
  }
  
  public func processStyleConfiguration(from style: [String: Any]) -> CheckoutComponents.DesignTokens? {
    let tokens = buildDesignTokens(from: style)
    return tokens
  }
  
  // MARK: - Private Extraction Methods
  
  private func extractColorTokens(from colorTokensDict: [String: Any]?) -> CheckoutComponents.ColorTokens {
    guard let colorTokensDict = colorTokensDict else {
      return CheckoutComponents.ColorTokens()
    }
    
    return CheckoutComponents.ColorTokens(
      action: colorFromString(colorTokensDict["action"] as? String) ?? Color.brightBlue,
      background: colorFromString(colorTokensDict["background"] as? String) ?? Color.white,
      border: colorFromString(colorTokensDict["border"] as? String) ?? Color.softGray,
      disabled: colorFromString(colorTokensDict["disabled"] as? String) ?? Color.brightGray,
      error: colorFromString(colorTokensDict["error"] as? String) ?? Color.deepRed,
      formBackground: colorFromString(colorTokensDict["formBackground"] as? String) ?? Color.white,
      formBorder: colorFromString(colorTokensDict["formBorder"] as? String) ?? Color.mediumGray,
      inverse: colorFromString(colorTokensDict["inverse"] as? String) ?? Color.white,
      outline: colorFromString(colorTokensDict["outline"] as? String) ?? Color.lightBlue,
      primary: colorFromString(colorTokensDict["primary"] as? String) ?? Color.black,
      secondary: colorFromString(colorTokensDict["secondary"] as? String) ?? Color.lightGray,
      success: colorFromString(colorTokensDict["success"] as? String) ?? Color.checkoutGreen
    )
  }
  
  private func extractFonts(from fontsDict: [String: Any]?) -> CheckoutComponents.Font.Style {
    guard let fontsDict = fontsDict else {
      return CheckoutComponents.Font.Style()
    }
    
    let buttonFont = extractFont(from: fontsDict["button"] as? [String: Any], defaultFont: .button)
    let footnoteFont = extractFont(from: fontsDict["footnote"] as? [String: Any], defaultFont: .footnote)
    let inputFont = extractFont(from: fontsDict["input"] as? [String: Any], defaultFont: .input)
    let labelFont = extractFont(from: fontsDict["label"] as? [String: Any], defaultFont: .label)
    let subheadingFont = extractFont(from: fontsDict["subheading"] as? [String: Any], defaultFont: .subheading)
        
    return CheckoutComponents.Font.Style(
      button: buttonFont,
      footnote: footnoteFont,
      input: inputFont,
      label: labelFont,
      subheading: subheadingFont
    )
  }
  
  private func extractFont(from fontDict: [String: Any]?, defaultFont: CheckoutComponents.Font) -> CheckoutComponents.Font {
    guard let fontDict = fontDict else {
      return defaultFont
    }

    let family = fontDict["font"] as? String
    let sizeNumber = fontDict["fontSize"] as? NSNumber
    let lineHeightNumber = fontDict["lineHeight"] as? NSNumber
    let letterSpacingNumber = fontDict["letterSpacing"] as? NSNumber

    let size = CGFloat(sizeNumber?.doubleValue ?? 17.0)
    let lineHeight = CGFloat(lineHeightNumber?.doubleValue ?? 0.0)
    let letterSpacing = CGFloat(letterSpacingNumber?.doubleValue ?? 0.0)

    let swiftUIFont: Font
    if let family = family, !family.isEmpty {
      swiftUIFont = Font.custom(family, size: size)
    } else {
      swiftUIFont = Font.system(size: size)
    }

    return CheckoutComponents.Font(font: swiftUIFont, lineHeight: lineHeight, letterSpacing: letterSpacing)
  }
  
  private func extractBorderRadius(from value: Any?) -> CheckoutComponents.BorderRadius {
    if let number = value as? NSNumber {
      return CheckoutComponents.BorderRadius(radius: number.doubleValue)
    }
    return CheckoutComponents.BorderRadius(radius: 8.0)
  }
  
  private func colorFromString(_ colorString: String?) -> Color? {
    guard let colorString = colorString,
          !colorString.isEmpty else {
      return nil
    }
    
    let hex = colorString.hasPrefix("#") ? String(colorString.dropFirst()) : colorString
    
    guard hex.count == 6,
          let hexValue = Int(hex, radix: 16) else {
      return nil
    }
    
    let red = Double((hexValue & 0xFF0000) >> 16) / 255.0
    let green = Double((hexValue & 0x00FF00) >> 8) / 255.0
    let blue = Double(hexValue & 0x0000FF) / 255.0
    
    return Color(red: red, green: green, blue: blue)
  }
}

// MARK: - Color Token Access Extension

extension Appearance {
  @objc public func getAvailableColorTokenKeys() -> [String] {
    return [
      "primary", "background", "action", "border", "disabled", "error",
      "formbackground", "formborder", "inverse", "outline", "secondary", "success"
    ]
  }
}
