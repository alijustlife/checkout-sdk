require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "CheckoutReactNativeComponents"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  s.platforms    = { :ios => min_ios_version_supported }
  s.source       = { :git => "https://github.com/checkout/checkout-react-native-components.git", :tag => "#{s.version}" }

  s.ios.vendored_frameworks = [
    "ios/frameworks/CheckoutComponentsSDK.xcframework",
  ]

  s.dependency 'Risk', '3.0.4'

  s.source_files = "ios/**/*.{h,m,mm,cpp,swift}"
  s.private_header_files = "ios/Sources/*.h"
  
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'SWIFT_OBJC_INTERFACE_HEADER_NAME' => 'CheckoutReactNativeComponents-Swift.h'
  }

  install_modules_dependencies(s)
end
