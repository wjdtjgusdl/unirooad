# TicketTransferApi

All URIs are relative to *https://api.uniroad-kr.store*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**_delete**](#_delete) | **DELETE** /api/tickets/{id} | 티켓 양도 삭제|
|[**complete**](#complete) | **PATCH** /api/tickets/{id}/complete | 판매 완료 처리|
|[**create**](#create) | **POST** /api/tickets | 티켓 양도 글 작성|
|[**getDetail**](#getdetail) | **GET** /api/tickets/{id} | 티켓 양도 상세 조회|
|[**update**](#update) | **PUT** /api/tickets/{id} | 티켓 양도 수정|

# **_delete**
> ApiResponseVoid _delete()


### Example

```typescript
import {
    TicketTransferApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TicketTransferApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance._delete(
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

# **complete**
> ApiResponseVoid complete()


### Example

```typescript
import {
    TicketTransferApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TicketTransferApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.complete(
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

# **create**
> ApiResponseLong create(ticketTransferRequestDto)


### Example

```typescript
import {
    TicketTransferApi,
    Configuration,
    TicketTransferRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TicketTransferApi(configuration);

let ticketTransferRequestDto: TicketTransferRequestDto; //

const { status, data } = await apiInstance.create(
    ticketTransferRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **ticketTransferRequestDto** | **TicketTransferRequestDto**|  | |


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

# **getDetail**
> ApiResponseTicketTransferResponseDto getDetail()


### Example

```typescript
import {
    TicketTransferApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TicketTransferApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getDetail(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseTicketTransferResponseDto**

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

# **update**
> ApiResponseVoid update(ticketTransferRequestDto)


### Example

```typescript
import {
    TicketTransferApi,
    Configuration,
    TicketTransferRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TicketTransferApi(configuration);

let id: number; // (default to undefined)
let ticketTransferRequestDto: TicketTransferRequestDto; //

const { status, data } = await apiInstance.update(
    id,
    ticketTransferRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **ticketTransferRequestDto** | **TicketTransferRequestDto**|  | |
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

