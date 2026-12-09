<!-- Generated file — do not edit; regenerated with the SDK. -->

# Images — operations

Accessor: `client.images` · Source: `src/resources/images.ts` · 1 operation · Request and error types: namespace `Images`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `carsxe`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getVehicleImages

- **Signature**: `getVehicleImages(request: Images.GetVehicleImagesRequest, options?: RequestOptions): ApiPromise<ImagesResponse, Images.GetVehicleImagesError>`
- **Wire**: `GET /images`
- **Auth**: any of `apiKeyQuery`, `x402Payment`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ImagesResponse`
- **Error**: `CarsxeError` with `kind: "api"`, an instance of `Images.GetVehicleImagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"usageLimitError"` [429] `UsageLimitError` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Images.GetVehicleImagesRequest` (11):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `make` | `query` | `string` | yes |
| `model` | `query` | `string` | yes |
| `year` | `query` | `string` | no |
| `trim` | `query` | `string` | no |
| `color` | `query` | `string` | no |
| `transparent` | `query` | `boolean` | no |
| `angle` | `query` | `AngleGetVehicleImages` | no |
| `photoType` | `query` | `PhotoTypeGetVehicleImages` | no |
| `size` | `query` | `SizeGetVehicleImages` | no |
| `license` | `query` | `LicenseGetVehicleImages` | no |
| `format` | `query` | `FormatVariantJgsrfi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AngleGetVehicleImages` | `angleGetVehicleImagesSchema` | `src/models/angle-get-vehicle-images.ts` |
| `PhotoTypeGetVehicleImages` | `photoTypeGetVehicleImagesSchema` | `src/models/photo-type-get-vehicle-images.ts` |
| `SizeGetVehicleImages` | `sizeGetVehicleImagesSchema` | `src/models/size-get-vehicle-images.ts` |
| `LicenseGetVehicleImages` | `licenseGetVehicleImagesSchema` | `src/models/license-get-vehicle-images.ts` |
| `FormatVariantJgsrfi` | `formatVariantJgsrfiSchema` | `src/models/format-variant-jgsrfi.ts` |
| `ImagesResponse` | `imagesResponseSchema` | `src/models/images-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `UsageLimitError` | `usageLimitErrorSchema` | `src/models/usage-limit-error.ts` |

