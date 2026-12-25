const BASE_URL = "https://api.cloudflare.com/client/v4/accounts/76e86be6b54b6a3ebe7107257f945715/r2/buckets/ellie-cartoons";
// const BASE_URL = "https://pub-f90fdc47008d4c558e60473b14ff3625.r2.dev";
const token = import.meta.env.VITE_READ_TOKEN;

async function request(path, method = "GET") {
  const headers = {};
  headers.Authorization = `Bearer ${token}`;
//   headers.Origin = `http://localhost:5173`;
//   console.log(headers);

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

export async function corsTest(){
    const response = await fetch(`${BASE_URL}/objects`, {
        method: 'GET',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'text/plain' // Custom headers (like Authorization) will be stripped
        },

    });

    const text = await response.text();
    const data = JSON.parse(text);
    return data;
}