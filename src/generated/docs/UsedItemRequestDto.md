# UsedItemRequestDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** |  | [default to undefined]
**content** | **string** |  | [default to undefined]
**price** | **number** |  | [default to undefined]
**region** | **string** |  | [default to undefined]
**semester** | **string** |  | [default to undefined]
**thumbnailImageUrl** | **string** |  | [default to undefined]
**items** | [**Array&lt;TradeItemRequestDto&gt;**](TradeItemRequestDto.md) |  | [optional] [default to undefined]
**categoryImages** | [**Array&lt;TradeCategoryImageRequestDto&gt;**](TradeCategoryImageRequestDto.md) |  | [optional] [default to undefined]

## Example

```typescript
import { UsedItemRequestDto } from './api';

const instance: UsedItemRequestDto = {
    title,
    content,
    price,
    region,
    semester,
    thumbnailImageUrl,
    items,
    categoryImages,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
