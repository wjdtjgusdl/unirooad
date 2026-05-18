# AccountBookApi

All URIs are relative to *https://api.uniroad-kr.store*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addTransaction**](#addtransaction) | **POST** /api/account-book | 가계부 내역 추가|
|[**getDailyDetails**](#getdailydetails) | **GET** /api/account-book/daily | 일간 상세 조회|
|[**getMonthlySummary**](#getmonthlysummary) | **GET** /api/account-book/summary | 월간 요약 조회|

# **addTransaction**
> ApiResponseLong addTransaction(accountBookRequest)

수입(충전) 또는 지출 내역을 추가하고 잔액을 업데이트합니다.

### Example

```typescript
import {
    AccountBookApi,
    Configuration,
    AccountBookRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new AccountBookApi(configuration);

let accountBookRequest: AccountBookRequest; //

const { status, data } = await apiInstance.addTransaction(
    accountBookRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountBookRequest** | **AccountBookRequest**|  | |


### Return type

**ApiResponseLong**

### Authorization

[jwtAuth](../README.md#jwtAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getDailyDetails**
> ApiResponseListAccountBookResponse getDailyDetails()

지정한 날짜의 전체 소비/충전 내역을 조회합니다.

### Example

```typescript
import {
    AccountBookApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AccountBookApi(configuration);

let date: string; // (default to undefined)

const { status, data } = await apiInstance.getDailyDetails(
    date
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **date** | [**string**] |  | defaults to undefined|


### Return type

**ApiResponseListAccountBookResponse**

### Authorization

[jwtAuth](../README.md#jwtAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMonthlySummary**
> ApiResponseMonthlySummaryResponse getMonthlySummary()

지정한 달의 날짜별 소비/충전액과 총액을 조회합니다.

### Example

```typescript
import {
    AccountBookApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AccountBookApi(configuration);

let year: number; // (default to undefined)
let month: number; // (default to undefined)

const { status, data } = await apiInstance.getMonthlySummary(
    year,
    month
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **year** | [**number**] |  | defaults to undefined|
| **month** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseMonthlySummaryResponse**

### Authorization

[jwtAuth](../README.md#jwtAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

