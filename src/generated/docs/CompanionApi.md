# CompanionApi

All URIs are relative to *https://api.uniroad-kr.store*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createPost**](#createpost) | **POST** /api/companions | 동행 구하기 게시글 작성|
|[**deletePost**](#deletepost) | **DELETE** /api/companions/{postId} | 동행 구하기 게시글 삭제|
|[**getMyPosts**](#getmyposts) | **GET** /api/companions/my | 내 동행 구하기 글 조회|
|[**getPostDetail**](#getpostdetail) | **GET** /api/companions/{postId} | 동행 구하기 상세 조회|
|[**getPosts**](#getposts) | **GET** /api/companions | 동행 구하기 목록 조회|
|[**updatePost**](#updatepost) | **PUT** /api/companions/{postId} | 동행 구하기 게시글 수정|

# **createPost**
> ApiResponseLong createPost(companionPostRequest)

새로운 동행 구하기 글을 작성합니다. (인증된 사용자만 가능)

### Example

```typescript
import {
    CompanionApi,
    Configuration,
    CompanionPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new CompanionApi(configuration);

let companionPostRequest: CompanionPostRequest; //

const { status, data } = await apiInstance.createPost(
    companionPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **companionPostRequest** | **CompanionPostRequest**|  | |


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

# **deletePost**
> ApiResponseVoid deletePost()

자신이 작성한 게시글을 삭제합니다.

### Example

```typescript
import {
    CompanionApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CompanionApi(configuration);

let postId: number; // (default to undefined)

const { status, data } = await apiInstance.deletePost(
    postId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **postId** | [**number**] |  | defaults to undefined|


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

# **getMyPosts**
> ApiResponseListCompanionPostResponse getMyPosts()

내가 작성한 동행 구하기 게시글 목록을 조회합니다.

### Example

```typescript
import {
    CompanionApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CompanionApi(configuration);

const { status, data } = await apiInstance.getMyPosts();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseListCompanionPostResponse**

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

# **getPostDetail**
> ApiResponseCompanionPostResponse getPostDetail()

게시글 상세 내용을 조회합니다. (인증된 사용자만 가능)

### Example

```typescript
import {
    CompanionApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CompanionApi(configuration);

let postId: number; // (default to undefined)

const { status, data } = await apiInstance.getPostDetail(
    postId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **postId** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseCompanionPostResponse**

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

# **getPosts**
> ApiResponseListCompanionPostResponse getPosts()

사용자의 파견 국가를 기반으로 동행 구하기 글 목록을 조회합니다. (인증된 사용자만 가능)

### Example

```typescript
import {
    CompanionApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CompanionApi(configuration);

const { status, data } = await apiInstance.getPosts();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseListCompanionPostResponse**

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

# **updatePost**
> ApiResponseVoid updatePost(companionPostRequest)

자신이 작성한 게시글을 수정합니다.

### Example

```typescript
import {
    CompanionApi,
    Configuration,
    CompanionPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new CompanionApi(configuration);

let postId: number; // (default to undefined)
let companionPostRequest: CompanionPostRequest; //

const { status, data } = await apiInstance.updatePost(
    postId,
    companionPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **companionPostRequest** | **CompanionPostRequest**|  | |
| **postId** | [**number**] |  | defaults to undefined|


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

