# VerificationApi

All URIs are relative to *https://api.uniroad-kr.store*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**approveVerification**](#approveverification) | **POST** /api/v1/verifications/{id}/approve | 인증 승인 (관리자)|
|[**getPendingVerifications**](#getpendingverifications) | **GET** /api/v1/verifications/pending | 대기 중인 인증 목록 조회 (관리자)|
|[**rejectVerification**](#rejectverification) | **POST** /api/v1/verifications/{id}/reject | 인증 거절 (관리자)|
|[**submitVerification**](#submitverification) | **POST** /api/v1/verifications | 인증 요청 제출|

# **approveVerification**
> ApiResponseVoid approveVerification()

특정 인증 요청을 승인합니다.

### Example

```typescript
import {
    VerificationApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new VerificationApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.approveVerification(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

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

# **getPendingVerifications**
> ApiResponseListAdminVerificationResponse getPendingVerifications()

승인이 필요한 모든 인증 요청 목록을 조회합니다.

### Example

```typescript
import {
    VerificationApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new VerificationApi(configuration);

const { status, data } = await apiInstance.getPendingVerifications();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseListAdminVerificationResponse**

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

# **rejectVerification**
> ApiResponseVoid rejectVerification(rejectRequest)

특정 인증 요청을 거절합니다.

### Example

```typescript
import {
    VerificationApi,
    Configuration,
    RejectRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new VerificationApi(configuration);

let id: number; // (default to undefined)
let rejectRequest: RejectRequest; //

const { status, data } = await apiInstance.rejectVerification(
    id,
    rejectRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **rejectRequest** | **RejectRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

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

# **submitVerification**
> ApiResponseVerificationResponse submitVerification(verificationRequest)

학생 또는 기관 인증 이미지를 제출합니다.

### Example

```typescript
import {
    VerificationApi,
    Configuration,
    VerificationRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new VerificationApi(configuration);

let verificationRequest: VerificationRequest; //

const { status, data } = await apiInstance.submitVerification(
    verificationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **verificationRequest** | **VerificationRequest**|  | |


### Return type

**ApiResponseVerificationResponse**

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

