# AccountBookRequest

가계부 내역 추가 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**amount** | **number** | 금액 | [default to undefined]
**type** | **string** | 거래 유형 (INCOME, EXPENSE) | [default to undefined]
**category** | **string** | 카테고리 (FOOD, TRANSPORT, SHOPPING, TRAVEL, ETC, CHARGE) | [default to undefined]
**title** | **string** | 내역 이름 | [default to undefined]
**description** | **string** | 설명 (선택) | [optional] [default to undefined]
**transactionDate** | **string** | 거래 날짜 | [default to undefined]

## Example

```typescript
import { AccountBookRequest } from './api';

const instance: AccountBookRequest = {
    amount,
    type,
    category,
    title,
    description,
    transactionDate,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
