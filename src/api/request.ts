import config from '@/config';

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: any
}

export function request<T = any>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, header = {} } = options;

  return new Promise((resolve, reject) => {
    uni.request({
      url: config.baseUrl + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header,
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as T);
        }
        else {
          uni.showToast({ title: '请求异常', icon: 'none' });
          reject(res);
        }
      },
      fail: () => {
        uni.showToast({ title: '网络异常', icon: 'none' });
        reject(new Error('network error'));
      },
    });
  });
}

// 快捷方法
export function get<T = any>(url: string, data?: any) {
  return request<T>({ url, method: 'GET', data });
}
export function post<T = any>(url: string, data?: any) {
  return request<T>({ url, method: 'POST', data });
}
