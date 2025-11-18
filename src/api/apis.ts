import axios from "axios";
// 获取后端统一实例
const blogBackend = axios.create({
  url: 'http://127.0.0.1:5001/api',
  timeout: 5000,
});

//后端统一地址
const backendAddress = 'http://127.0.0.1:5001/api';
//获取在线视频（来自b站）
function getOnlineVideoAPI(bvid:number, cid:number){
  blogBackend.post('/videoplay', {
    bvid,
    cid,
  });
}

export {
  getOnlineVideoAPI,
  backendAddress
}