# ChatRoomRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**referenceType** | **string** | 참조 타입 (TRADE, MENTOR 등) | [optional] [default to undefined]
**referenceId** | **number** | 참조 대상 ID (게시글 ID 등) | [optional] [default to undefined]
**targetMemberId** | **number** | 채팅 상대방 멤버 ID | [optional] [default to undefined]

## Example

```typescript
import { ChatRoomRequest } from './api';

const instance: ChatRoomRequest = {
    referenceType,
    referenceId,
    targetMemberId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
