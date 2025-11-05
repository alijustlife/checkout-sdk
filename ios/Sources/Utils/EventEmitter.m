#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>

@interface RCT_EXTERN_MODULE(EventEmitter, RCTEventEmitter)
RCT_EXTERN_METHOD(resolveHandleSubmit:(NSDictionary *)data)
RCT_EXTERN_METHOD(rejectHandleSubmit:(NSString *)message)
@end
