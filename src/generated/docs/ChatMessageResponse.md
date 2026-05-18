# ChatMessageResponse

채팅 메시지 응답 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** | 메시지 ID | [optional] [default to undefined]
**roomId** | **number** | 채팅방 ID | [optional] [default to undefined]
**senderId** | **number** | 발신자 ID | [optional] [default to undefined]
**message** | **string** | 메시지 내용 | [optional] [default to undefined]
**type** | **string** | 메시지 타입 (TALK, ENTER 등) | [optional] [default to undefined]
**createdAt** | **string** | 메시지 생성 일시 | [optional] [default to undefined]

## Example

```typescript
import { ChatMessageResponse } from './api';

const instance: ChatMessageResponse = {
    id,
    roomId,
    senderId,
    message,
    type,
    createdAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
