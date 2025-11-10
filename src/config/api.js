// API配置
// 可以通过环境变量 REACT_APP_API_BASE_URL 来覆盖默认配置
// 例如: REACT_APP_API_BASE_URL=https://api.example.com npm start
const DEFAULT_BASE_URL = 'http://localhost:8080/api';

export default {
  BASE_URL: process.env.REACT_APP_API_BASE_URL || DEFAULT_BASE_URL
}