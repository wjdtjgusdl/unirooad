# S3Api

All URIs are relative to *https://api.uniroad-kr.store*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getPresignedUrl**](#getpresignedurl) | **POST** /api/s3/presigned-url | Presigned URL 발급|

# **getPresignedUrl**
> ApiResponsePresignedUrlResponseDto getPresignedUrl(presignedUrlRequestDto)


### Example

```typescript
import {
    S3Api,
    Configuration,
    PresignedUrlRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new S3Api(configuration);

let presignedUrlRequestDto: PresignedUrlRequestDto; //

const { status, data } = await apiInstance.getPresignedUrl(
    presignedUrlRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **presignedUrlRequestDto** | **PresignedUrlRequestDto**|  | |


### Return type

**ApiResponsePresignedUrlResponseDto**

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

