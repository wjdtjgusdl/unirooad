# MonthlySummaryResponse

월간 가계부 요약 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**totalIncome** | **number** | 해당 월 총 충전액 | [optional] [default to undefined]
**totalExpense** | **number** | 해당 월 총 소비액 | [optional] [default to undefined]
**dailySummaries** | [**{ [key: string]: DailySummary; }**](DailySummary.md) | 날짜별 요약 (날짜 -&gt; {income, expense}) | [optional] [default to undefined]

## Example

```typescript
import { MonthlySummaryResponse } from './api';

const instance: MonthlySummaryResponse = {
    totalIncome,
    totalExpense,
    dailySummaries,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
