import Foundation

@objc(Arch)
public class Arch: NSObject {
  
  @objc public static var arch: String {
    return isNewArchitectureEnabled() ? "Fabric" : "Paper"
  }
  
  private static func isNewArchitectureEnabled() -> Bool {
    #if RCT_NEW_ARCH_ENABLED
      return true
    #else
      return false
    #endif
  }
}
