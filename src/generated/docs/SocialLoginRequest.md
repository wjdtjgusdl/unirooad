# SocialLoginRequest

소셜 로그인 요청 (App SDK 전용)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**provider** | **string** | 소셜 프로바이더 (kakao, naver) | [default to undefined]
**accessToken** | **string** | 소셜 액세스 토큰 (SDK에서 획득한 것) | [default to undefined]

## Example

```typescript
import { SocialLoginRequest } from './api';

const instance: SocialLoginRequest = {
    provider,
    accessToken,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
