// frontend/src/lib/api.js
'use client';

const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const handleResponse = async (response) => {
  const rawText = await response.text();

  let data;
  try {
    data = JSON.parse(rawText);
  } catch (err) {
    throw new Error("Failed to parse JSON response.");
  }

  return {
    success: response.ok,
    data: response.ok ? data : null,
    error: !response.ok ? data?.error || { message: 'Something went wrong' } : null,
  };
};

const createRequest = () => {
  return async (
    method,
    url,
    body = null,
    includeToken = true,
    isFileUpload = false
  ) => {
    let token = localStorage.getItem("token");
    let headers = includeToken && token
      ? { Authorization: `Bearer ${token}` }
      : {};

    if (!isFileUpload) {
      headers["Content-Type"] = "application/json";
    }

    const fetchOptions = {
      method,
      headers,
      ...(body && { body: isFileUpload ? body : JSON.stringify(body) }),
    };

    let response = await fetch(`${BASE_URL}${url}`, fetchOptions);
    return handleResponse(response);
  };
};

const request = createRequest();

export const api = {
  get: (url) => request("GET", url),
  post: (url, body) => request("POST", url, body),
  put: (url, body) => request("PUT", url, body),
  patch: (url, body) => request("PATCH", url, body),
  delete: (url) => request("DELETE", url),
  postFile: (url, formData) => request("POST", url, formData, true, true),
  putFile: (url, formData) => request("PUT", url, formData, true, true),
};