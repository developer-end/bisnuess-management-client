import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';

const axiosInstance = axios.create();

// Flag to prevent multiple simultaneous refresh requests
let isRefreshing = false;
let failedQueue: Array<{
    resolve: (value?: any) => void;
    reject: (reason?: any) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });

    failedQueue = [];
};

axiosInstance.interceptors.request.use(
    async (config) => {
        const accessToken = sessionStorage.getItem("auth_token");
        // Remove quotes if present (handles JSON stringified tokens)
        const cleanToken = accessToken?.replace(/^["']|["']$/g, '') || null;

        if (config.headers && cleanToken) {
            config.headers['Authorization'] = `Bearer ${cleanToken}`;
            // config.headers['x-api-key'] = AUTH_KEY;
        }

        return config;
    },
    (error) => Promise.reject(new Error(error))
);

axiosInstance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Check if error is 401 and we haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // If already refreshing, queue this request
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then(token => {
                        if (originalRequest.headers) {
                            originalRequest.headers['Authorization'] = `Bearer ${token}`;
                        }
                        return axiosInstance(originalRequest);
                    })
                    .catch(err => {
                        return Promise.reject(err);
                    });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const refreshToken = sessionStorage.getItem('refresh_token');
            const cleanRefreshToken = refreshToken?.replace(/^["']|["']$/g, '') || null;

            if (!cleanRefreshToken) {
                // No refresh token available, redirect to login
                processQueue(new Error('No refresh token available'), null);
                isRefreshing = false;

                // Clear tokens and redirect to login
                sessionStorage.removeItem('auth_token');
                sessionStorage.removeItem('refresh_token');
                window.location.href = '/auth';

                return Promise.reject(error);
            }

            try {
                // Call refresh token endpoint
                const response = await axios.post<{
                    success: boolean;
                    data: {
                        access_token: string;
                        token_type: string;
                        expires_in: number;
                        refresh_token: string;
                    };
                }>(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}/auth/refresh`, {
                    refresh_token: cleanRefreshToken
                });

                if (response.data.success && response.data.data) {
                    const { access_token, refresh_token } = response.data.data;

                    // Update tokens in sessionStorage
                    sessionStorage.setItem('auth_token', access_token);
                    sessionStorage.setItem('refresh_token', refresh_token);

                    // Update the authorization header
                    if (originalRequest.headers) {
                        originalRequest.headers['Authorization'] = `Bearer ${access_token}`;
                    }

                    // Process queued requests
                    processQueue(null, access_token);

                    // Dispatch event for auth state update
                    window.dispatchEvent(
                        new CustomEvent('auth-change', {
                            detail: { token: access_token },
                        })
                    );

                    isRefreshing = false;

                    // Retry the original request
                    return axiosInstance(originalRequest);
                }

                throw new Error('Token refresh failed');
            } catch (refreshError) {
                processQueue(refreshError instanceof Error ? refreshError : new Error('Token refresh failed'), null);
                isRefreshing = false;

                // Clear tokens and redirect to login
                sessionStorage.removeItem('auth_token');
                sessionStorage.removeItem('refresh_token');
                window.location.href = '/auth';

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;