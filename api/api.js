const BASE_URL = "https://api.cloudflare.com/client/v4/accounts/76e86be6b54b6a3ebe7107257f945715/r2/buckets/ellie-cartoons";
const token = import.meta.env.VITE_READ_TOKEN;

async function request(path, method = "GET") {
  const headers = {};
  headers.Authorization = `Bearer ${token}`;
//   headers.Origin = 

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
  });

  const text = await response.text();
  const data = JSON.parse(text);

//   let data;

//   try {
//     data = JSON.parse(text);
//   } catch {
//     data = text;
//   }

//   if (!response.ok) {
//     const error = new Error(
//       data?.message ||
//         data?.error ||
//         (typeof data === "string" && data) ||
//         "Request failed",
//     );

//     error.status = response.status;

//     throw error;
//   }

  return data;
}

export function apiGet(path) {
  return request(path);
}