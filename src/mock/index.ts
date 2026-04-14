import type { App } from 'vue';

export function setupMockServer(app?: App) {
//   setupMock({
//     mock: import.meta.env.VITE_APP_USE_MOCK === '1',
//     setup() {
//       // 挂载所有接口
//       const prefix = import.meta.env.VITE_APP_API_URL;
//       Object.values(mocks).forEach((api: any) => {
//         if (api) {
//           const url = new RegExp(`${prefix}${api.url}(\\?.*)?$`);
//           const method = api.method;
//           const response = api.response;
//           const { mock } = createMockAdapter();
//           mock(url, method, response);
//         }
//       });
//     },
//   });
}
