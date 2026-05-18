# ChatApi

All URIs are relative to *https://api.uniroad-kr.store*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createChatRoom**](#createchatroom) | **POST** /api/v1/chat/rooms | 채팅방 생성 또는 조회|
|[**getChatMessages**](#getchatmessages) | **GET** /api/v1/chat/rooms/{roomId}/messages | 채팅 메시지 내역 조회|
|[**getMyRooms**](#getmyrooms) | **GET** /api/v1/chat/rooms | 내 채팅방 목록 조회|

# **createChatRoom**
> ChatRoomResponse createChatRoom(chatRoomRequest)

게시글 정보를 바탕으로 채팅방을 생성하거나, 이미 존재하는 경우 기존 방을 반환합니다.

### Example

```typescript
import {
    ChatApi,
    Configuration,
    ChatRoomRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new ChatApi(configuration);

let chatRoomRequest: ChatRoomRequest; //

const { status, data } = await apiInstance.createChatRoom(
    chatRoomRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **chatRoomRequest** | **ChatRoomRequest**|  | |


### Return type

**ChatRoomResponse**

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

# **getChatMessages**
> Array<ChatMessageResponse> getChatMessages()

특정 채팅방의 이전 메시지 내역을 페이징하여 조회합니다.

### Example

```typescript
import {
    ChatApi,
    Configuration,
    Pageable
} from './api';

const configuration = new Configuration();
const apiInstance = new ChatApi(configuration);

let roomId: number; // (default to undefined)
let pageable: Pageable; // (default to undefined)

const { status, data } = await apiInstance.getChatMessages(
    roomId,
    pageable
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **roomId** | [**number**] |  | defaults to undefined|
| **pageable** | **Pageable** |  | defaults to undefined|


### Return type

**Array<ChatMessageResponse>**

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

# **getMyRooms**
> Array<ChatRoomResponse> getMyRooms()

로그인한 사용자가 참여 중인 모든 채팅방 목록을 조회합니다.

### Example

```typescript
import {
    ChatApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ChatApi(configuration);

const { status, data } = await apiInstance.getMyRooms();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<ChatRoomResponse>**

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

