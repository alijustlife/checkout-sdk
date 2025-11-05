#if RCT_NEW_ARCH_ENABLED

#import "CheckoutModule.h"

#if __has_include(<CheckoutReactNativeComponents/CheckoutReactNativeComponents-Swift.h>)
  #import <CheckoutReactNativeComponents/CheckoutReactNativeComponents-Swift.h>
#else
  #import <CheckoutReactNativeComponents-Swift.h>
#endif

@interface CheckoutModule()
@end

@implementation CheckoutModule

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const facebook::react::ObjCTurboModule::InitParams &)params {
  return std::make_shared<facebook::react::NativeCheckoutModuleSpecJSI>(params);
}

- (void)initialize:(JS::NativeCheckoutModule::InitializeArgs &)args
           resolve:(nonnull RCTPromiseResolveBlock)resolve
            reject:(nonnull RCTPromiseRejectBlock)reject {
  NSMutableDictionary *argsDict = [[NSMutableDictionary alloc] init];
  
  argsDict[@"environment"] = args.environment();
  argsDict[@"publicKey"] = args.publicKey();
  argsDict[@"paymentSession"] = args.paymentSession();
  argsDict[@"locale"] = args.locale();
  argsDict[@"translations"] = args.translations();
  argsDict[@"style"] = args.style();
  argsDict[@"merchantIdentifier"] = args.merchantIdentifier();
  
  CheckoutModuleHandler *handler = [CheckoutModuleHandler sharedInstance];
  [handler initializeWithArgs:argsDict completion:^(NSError * _Nullable error) {
      if (error) {
          NSString *code = [NSString stringWithFormat:@"%ld", (long)error.code];
          reject(code, error.localizedDescription, error);
      } else {
          resolve(@(YES));
      }
  }];
}

- (void)clear:(nonnull RCTPromiseResolveBlock)resolve reject:(nonnull RCTPromiseRejectBlock)reject {
  CheckoutModuleHandler *handler = [CheckoutModuleHandler sharedInstance];
  BOOL success = [handler clear];
  if (success) {
      resolve(@(YES));
  } else {
      NSError *error = [CheckoutErrorBridge errorFor:CheckoutErrorClearFailed];
      NSString *code = [NSString stringWithFormat:@"%ld", (long)error.code];
      reject(code, error.localizedDescription, error);
  }
}

+ (NSString *)moduleName {
  return @"CheckoutModule";
}

@end
#endif
