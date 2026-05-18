# UsedItemApi

All URIs are relative to *https://api.uniroad-kr.store*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createUsedItem**](#createuseditem) | **POST** /api/used-items | 중고거래 게시글 작성|
|[**deleteUsedItem**](#deleteuseditem) | **DELETE** /api/used-items/{id} | 중고거래 게시글 삭제|
|[**getUsedItem**](#getuseditem) | **GET** /api/used-items/{id} | 중고거래 게시글 상세 조회|
|[**getUsedItems**](#getuseditems) | **GET** /api/used-items | 중고거래 게시글 목록 조회|

# **createUsedItem**
> ApiResponseLong createUsedItem(usedItemRequestDto)

인증된(VERIFIED) 또는 관리자(ADMIN)만 작성할 수 있습니다.

### Example

```typescript
import {
    UsedItemApi,
    Configuration,
    UsedItemRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new UsedItemApi(configuration);

let usedItemRequestDto: UsedItemRequestDto; //

const { status, data } = await apiInstance.createUsedItem(
    usedItemRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **usedItemRequestDto** | **UsedItemRequestDto**|  | |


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

# **deleteUsedItem**
> ApiResponseVoid deleteUsedItem()

작성자 본인 또는 관리자만 삭제할 수 있습니다.

### Example

```typescript
import {
    UsedItemApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsedItemApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteUsedItem(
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

# **getUsedItem**
> ApiResponseUsedItemResponseDto getUsedItem()


### Example

```typescript
import {
    UsedItemApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsedItemApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getUsedItem(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseUsedItemResponseDto**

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

# **getUsedItems**
> ApiResponseListUsedItemSummaryResponseDto getUsedItems()

로그인 사용자의 경우 소속 지역 게시글을 우선 정렬하고, 이후 최신순으로 조회합니다.

### Example

```typescript
import {
    UsedItemApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsedItemApi(configuration);

const { status, data } = await apiInstance.getUsedItems();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseListUsedItemSummaryResponseDto**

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

