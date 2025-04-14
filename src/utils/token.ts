// 封装本地存储数据与读取数据方法
export const SET_TOKEN = (token: string) => {
  localStorage.setItem("TOKEN", token);
};
export const GET_TOKEN = () => {
  return localStorage.getItem("TOKEN");
};
// 删除本地存储的方法
export const OUT_TOKEN = () => {
  return localStorage.removeItem("TOKEN");
};
