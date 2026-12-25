
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export const fetchCourses = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Lỗi HTTP: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Dữ liệu API không hợp lệ!');
    }

    return data;
  } catch (error) {
    throw new Error(
      error.message || 'Không thể kết nối đến máy chủ!'
    );
  }
};
