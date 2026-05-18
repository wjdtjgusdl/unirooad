# UsedItemResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [optional] [default to undefined]
**title** | **string** |  | [optional] [default to undefined]
**content** | **string** |  | [optional] [default to undefined]
**price** | **number** |  | [optional] [default to undefined]
**region** | **string** |  | [optional] [default to undefined]
**semester** | **string** |  | [optional] [default to undefined]
**authorName** | **string** |  | [optional] [default to undefined]
**thumbnailImageUrl** | **string** |  | [optional] [default to undefined]
**items** | [**Array&lt;TradeItemResponseDto&gt;**](TradeItemResponseDto.md) |  | [optional] [default to undefined]
**categoryImages** | [**Array&lt;TradeCategoryImageResponseDto&gt;**](TradeCategoryImageResponseDto.md) |  | [optional] [default to undefined]
**createdAt** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { UsedItemResponseDto } from './api';

const instance: UsedItemResponseDto = {
    id,
    title,
    content,
    price,
    region,
    semester,
    authorName,
    thumbnailImageUrl,
    items,
    categoryImages,
    createdAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
