# CompanionPostRequest

동행 구하기 게시글 작성/수정 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | 제목 | [default to undefined]
**content** | **string** | 내용 | [default to undefined]
**startDate** | **string** | 시작 날짜 | [default to undefined]
**endDate** | **string** | 종료 날짜 | [default to undefined]
**country** | **string** | 나라 | [default to undefined]
**region** | **string** | 지역 | [default to undefined]
**chatLink** | **string** | 오픈채팅방 링크 | [default to undefined]
**status** | **string** | 모집 상태 | [default to undefined]
**capacity** | **number** | 정원 | [default to undefined]
**currentParticipants** | **number** | 현재 참여 인원 | [default to undefined]
**genderRatio** | **string** | 성비 (선택) | [optional] [default to undefined]

## Example

```typescript
import { CompanionPostRequest } from './api';

const instance: CompanionPostRequest = {
    title,
    content,
    startDate,
    endDate,
    country,
    region,
    chatLink,
    status,
    capacity,
    currentParticipants,
    genderRatio,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
